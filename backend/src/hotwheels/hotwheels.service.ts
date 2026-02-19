import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHotwheelDto } from './dto/create-hotwheel.dto';
import { UpdateHotwheelDto } from './dto/update-hotwheel.dto';
import { Estado } from '@prisma/client';

@Injectable()
export class HotwheelsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(search?: string, estado?: string) {
    const where: any = {};

    if (search) {
      where.OR = [
        { nombre: { contains: search, mode: 'insensitive' } },
        { serie: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (estado && ['TENGO', 'BUSCANDO', 'VENDIDO'].includes(estado)) {
      where.estado = estado as Estado;
    }

    return this.prisma.hotWheel.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.hotWheel.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Hot Wheel #${id} no encontrado`);
    return item;
  }

  async create(dto: CreateHotwheelDto) {
    return this.prisma.hotWheel.create({
      data: {
        ...dto,
        estado: (dto.estado as Estado) ?? Estado.TENGO,
      },
    });
  }

  async update(id: number, dto: UpdateHotwheelDto) {
    await this.findOne(id);
    return this.prisma.hotWheel.update({
      where: { id },
      data: {
        ...dto,
        ...(dto.estado && { estado: dto.estado as Estado }),
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.hotWheel.delete({ where: { id } });
  }

  async stats() {
    const [total, tengo, buscando, vendido] = await Promise.all([
      this.prisma.hotWheel.count(),
      this.prisma.hotWheel.count({ where: { estado: 'TENGO' } }),
      this.prisma.hotWheel.count({ where: { estado: 'BUSCANDO' } }),
      this.prisma.hotWheel.count({ where: { estado: 'VENDIDO' } }),
    ]);
    const valorTotal = await this.prisma.hotWheel.aggregate({
      where: { estado: { in: ['TENGO', 'VENDIDO'] } },
      _sum: { precio: true },
    });
    return {
      total,
      tengo,
      buscando,
      vendido,
      valorTotal: valorTotal._sum.precio ?? 0,
    };
  }
}
