from odoo import models, api

class StudentDashboard(models.Model):
    _name = 'student.dashboard'
    _description = 'Student Dashboard'
    
    @api.model
    def get_dashboard_data(self):
        students = self.env['student.info']

        

        total = students.search_count([])
        done = students.search_count([('status', '=', 'done')])
        draft = students.search_count([('status', '=', 'draft')])

        # group data for chart
        chart_data = students.read_group(
            [],
            ['status'],
            ['status']
        )

        return {
            'total': total,
            'done': done,
            'draft': draft,
            'chart': chart_data,
        }