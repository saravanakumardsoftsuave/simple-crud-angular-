import { Injectable } from '@angular/core';
import { User } from '../models/user.model';


@Injectable({providedIn:'root'})

export class Userservice
{
    private users: User[] =[];


    getUsers()
    {
        return this.users;
    }

    addUser(user:User)
    {
        this.users.push(user)
    }

    updateUser(user:User)
    {
        const index = this.users.findIndex(u => u.id === user.id);
        this.users[index]=user;
    }
    
    deleteUser(id:number)
    {
        this.users.filter(u => u.id !== id)
    }
}