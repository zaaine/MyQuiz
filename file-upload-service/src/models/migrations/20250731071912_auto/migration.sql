-- CreateTable
CREATE TABLE "public"."File" (
    "id" SERIAL NOT NULL,
    "size" INTEGER NOT NULL,
    "new_filename" TEXT NOT NULL,
    "original_filename" TEXT NOT NULL,
    "mimetype" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "File_pkey" PRIMARY KEY ("id")
);
