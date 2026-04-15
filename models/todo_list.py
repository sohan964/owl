from odoo import api, fields, models


class OwlTodo(models.Model):
    _name = 'owl.todo.list'
    _description = 'OWL TODO List APP'

    name=fields.Char(string="Task Name")
    completed = fields.Boolean()
    color=fields.Char()