import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";
import type { ActionType, DefaultOptions } from "../../Types";

@Entity("action")
export default class ActionModel {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 22 })
    caseID!: string;

    @Column({ type: "varchar", length: 22 })
    userID!: string;

    @Column({ type: "varchar", length: 22 })
    moderatorID!: string;

    @Column({ type: "varchar", length: 22 })
    reason!: string;

    @Column({ type: "varchar", length: 22 })
    timestamp!: string;

    @Column({ type: "varchar", length: 22 })
    type!: ActionType;

    @Column({ type: "varchar", length: 22 })
    active!: DefaultOptions;
};