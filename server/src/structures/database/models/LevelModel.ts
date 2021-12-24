import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity("level")
export default class LevelModel {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 22 })
    userID!: string;

    @Column({ type: "varchar", length: 22 })
    xp!: string;

    @Column({ type: "varchar", length: 22 })
    level!: string;
};