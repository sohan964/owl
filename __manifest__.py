{
    'name': "OWL Tutorial",
    'author': 'Betopia Group',
    'category': 'TODO',
    'version' : "19.0.1.0.0",
    'license': 'LGPL-3',
    'data':[
        "security/ir.model.access.csv",
        "views/todo_list.xml",
        "views/student_info_views.xml",
        "views/sales_dashboard.xml",
        "views/work_views.xml",
    ],
    'depends':[
        'base',
        'mail',
        'web',
        'sale',
        'board'
        
    ],
    'application': True,
    'installable': True,
    'assets':{
        'web.assets_backend':[
            'owl/static/src/components/**/*.js',
            'owl/static/src/components/**/*.scss',
            'owl/static/src/components/**/*.xml',
            # 'owl/static/node_modules/moment/moment.js'
            
        ],
    },
}  