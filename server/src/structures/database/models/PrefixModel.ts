import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity("prefix")
export default class PrefixModel {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 22 })
    prefix!: string;

    @Column({ type: "varchar", length: 22 })
    guildID!: string;
};