import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

export enum TodoStatus {
    TODO = 'TODO',
    IN_PROGRESS = 'IN_PROGRESS',
    DONE = 'DONE',
}

@Entity()
export class Todo {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({nullable: false})
    title: string;

    @Column({nullable: true})
    description?: string;

    @Column({type: 'text', default: TodoStatus.TODO})
    status: TodoStatus;

    @CreateDateColumn({ type: 'datetime' })
    created_at: Date;

}