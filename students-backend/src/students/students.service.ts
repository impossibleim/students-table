import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
  ) {}

  findAll(): Promise<Student[]> {
    return this.studentRepo.find();
  }

  create(data: Partial<Student>): Promise<Student> {
    return this.studentRepo.save(data);
  }

  async update(id: number, data: Partial<Student>): Promise<Student> {
    await this.studentRepo.update(id, data);
    return this.studentRepo.findOneBy({ id });
  }

  remove(id: number) {
    return this.studentRepo.delete(id);
  }
}
