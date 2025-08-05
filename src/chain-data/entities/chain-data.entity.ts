import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('chain_data')
export class ChainData {
  @PrimaryGeneratedColumn()
  @ApiProperty({ description: '主键ID', example: 1 })
  id: number;

  @Column({ type: 'varchar', length: 100, comment: '链名称' })
  @ApiProperty({ description: '链名称', example: 'Ethereum' })
  chainName: string;

  @Column({ type: 'text', comment: '私钥' })
  @ApiProperty({ description: '私钥', example: '0x...' })
  privateKey: string;

  @Column({ type: 'varchar', length: 100, comment: '地址' })
  @ApiProperty({ description: '地址', example: '0x...' })
  address: string;

  @Column({ type: 'decimal', precision: 18, scale: 8, comment: '余额' })
  @ApiProperty({ description: '余额', example: '1.5' })
  balance: number;

  @CreateDateColumn({ comment: '上传时间' })
  @ApiProperty({ description: '上传时间', example: '2024-01-01T00:00:00.000Z' })
  uploadTime: Date;
}