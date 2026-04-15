/** @odoo-module **/

import { registry } from "@web/core/registry"
import { Component, useState, onWillStart, useRef } from "@odoo/owl"
import { useService } from "@web/core/utils/hooks"
export class OwlStudentInfo extends Component {
    setup() {
        this.state = useState({
            studentList: []
        })

        this.orm = useService("orm")
        this.model = "student.info"

        //get all data
        onWillStart( async() =>{
            await this.getAllStudent()
        })
    }

    async getAllStudent(){
        this.state.studentList = await this.orm.searchRead(this.model, [], ['name', 'status'])
    }

    addStudent(){
        
    }

    editStudent(){

    }

}

OwlStudentInfo.template = "owl.StudentInfo"
registry.category('actions').add('owl.action_student_info_js', OwlStudentInfo);