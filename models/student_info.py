from odoo import models, fields

class Student(models.Model):
    _name = "student.info"

    name = fields.Char()
    status = fields.Selection([
        ('draft', 'Draft'),
        ('done', 'Done')
    ])