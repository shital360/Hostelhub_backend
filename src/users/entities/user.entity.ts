
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true, collection: 'users' })
export class User {

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  email: string;

  @Prop({ required: true, unique: true, trim: true })
  username: string;

  @Prop({
    required: true,
    minlength: 6,
    select: false,
  })
  password: string;

  @Prop({ required: true, trim: true })
  phoneNumber: string;

  @Prop({ default: 'default-profile.png' })
  profilePicture: string;

  @Prop({
    default: 'student',
    enum: ['student', 'admin'],
  })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
