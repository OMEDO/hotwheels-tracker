-- CreateEnum
CREATE TYPE "Estado" AS ENUM ('TENGO', 'BUSCANDO', 'VENDIDO');

-- CreateTable
CREATE TABLE "HotWheel" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "serie" TEXT NOT NULL,
    "anio" INTEGER NOT NULL,
    "color" TEXT NOT NULL,
    "precio" DOUBLE PRECISION NOT NULL,
    "estado" "Estado" NOT NULL DEFAULT 'TENGO',
    "imagen" TEXT,
    "notas" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HotWheel_pkey" PRIMARY KEY ("id")
);
