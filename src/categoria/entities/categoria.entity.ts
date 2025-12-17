import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { IsNotEmpty, MaxLength } from 'class-validator';

@Entity({ name: 'tb_categorias' })
export class Categoria {
  @PrimaryGeneratedColumn()
  id!: number;

  @IsNotEmpty()
  @MaxLength(100)
  @Column({ length: 100, nullable: false })
  tipo!: string;

  @IsNotEmpty()
  @MaxLength(255)
  @Column({ length: 255, nullable: false })
  descricao!: string;
}
