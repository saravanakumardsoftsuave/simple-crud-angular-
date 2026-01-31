import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Userservice } from '../services/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-user',
  imports: [CommonModule,FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class crud {

  users: User[] = [];
  user: User = { id: 0, name: '', email: ''};
  isEdit = false;

  constructor (private Userservices: Userservice)
  {
    this.users=this.Userservices.getUsers();
  }
   
  saveUser()
  {
    if(this.isEdit)
    {
      this.Userservices.updateUser(this.user);
    }
    else{
      this.user.id= Date.now();
      this.Userservices.addUser(this.user);
    }
  }
    editUser(u: User) 
    {
    this.user = { ...u };
    this.isEdit = true;
  }
    deleteUser(id: number)
    {
      this.Userservices.deleteUser(id);
    }
  reset()
  {
    this.user = { id: 0, name: '', email: ''};
    this.isEdit = false;
  
  }
}
