import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity("disabled")
export default class DisabledModel {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "boolean" })
    disabled!: boolean;

    @Column({ type: "varchar", length: 22 })
    ID!: string;
};