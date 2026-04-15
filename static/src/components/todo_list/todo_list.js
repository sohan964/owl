/** @odoo-module **/

import {registry} from "@web/core/registry";
const {Component, useState, onWillStart, useRef, onMounted} = owl;
// import { Component, onMounted } from "@odoo/owl";
import {useService} from "@web/core/utils/hooks"

export class OwlTodoList extends Component{
    setup(){
        this.state = useState({
            task:{name:"", color:"#FF0000", completed:false}, //default value when creating
            taskList:[], //store data in this list and send it to xml
            isEdit: false,
            activeId: false,
        })

        // connect to orm and model
        this.orm = useService("orm")
        this.model = "owl.todo.list"

        //for search
        this.searchInput = useRef("search-input")
        //get all data
        onWillStart( async() =>{
            await this.getAllTasks()
        })
    }
    //the method to getall data
    async getAllTasks(){
        this.state.taskList = await this.orm.searchRead(this.model, [], ['name', 'color', 'completed'])
    }

    
    addTask(){
        this.resetForm()
        this.state.activeId = false
        this.state.isEdit = false
    }

    //edit Data
    editTask(task){
        this.state.activeId = task.id
        this.state.isEdit = true
        this.state.task = {...task}
    }

    //save task
    async saveTask(){
        console.log(this.state.task)
        
        if(!this.state.isEdit){
            //add new data get from the modal
            await this.orm.create(this.model,[{name: this.state.task.name, color: this.state.task.color, completed: this.state.task.completed}])
        }else{
            //this is for edit
            await this.orm.write(this.model,[this.state.activeId], this.state.task)
        }
        
        await this.getAllTasks();
    }

    //to reset the modal
    resetForm(){
        this.state.task = {name:"", color:"#FF0000", completed:false}
    }
    //to delete
    async deleteTask(task){
        await this.orm.unlink(this.model,[task.id])
        await this.getAllTasks();
    }

    //search data
    async searchTasks(){
        const text = this.searchInput.el.value
        console.log(text)
        this.state.taskList = await this.orm.searchRead(this.model, [['name','ilike',text]],['name','color','completed'])
    }

    //taggle click
    async toggleTask(e, task){
        await this.orm.write(this.model, [task.id],{completed:e.target.checked})
        await this.getAllTasks()
    }


}
OwlTodoList.template = 'owl.TodoList'
registry.category('actions').add('owl.action_todo_list_js', OwlTodoList);

// 38:34