from odoo import models, fields

class WorkStatus(models.Model):
    _name = 'work.status'
    _description = 'Work Status'

    name = fields.Char(string="Task Name")
    is_done = fields.Boolean(string="Work Done?")

    def open_work_dialog(self):
        return {
            'type': 'ir.actions.client',
            'tag': 'work_dialog_action',
            'params': {
                'record_id': self.id,
            }
        }