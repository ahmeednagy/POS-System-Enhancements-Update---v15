# -*- coding: utf-8 -*-
{
    'name': "Pos Modification",

    'summary': '',

    'description': """
        - Add Custom Button
        - Display Or Hide Buttons via boolean field in pos config
    """,

    "author": "Ahmed Nagy",
    "license": "LGPL-3",
    "website": "",
    # 'category': 'Accounting & Finance',
    'sequence': -100,
    'version': '15.0.1.0',

    # any module necessary for this one to work correctly
    'depends': ['point_of_sale'],

    # always loaded
    'data': [
         'views/pos_config_view.xml',
    ],


    'assets': {
        'web.assets_backend': [
            'custom_pos/static/src/js/add_button.js',
            'custom_pos/static/src/js/hiden_clear_button.js',
            'custom_pos/static/src/js/clear_all_button.js',
        ],
        'web.assets_qweb': [
            'custom_pos/static/src/xml/add_button.xml',
            'custom_pos/static/src/xml/hiden_clear_button.xml',
            'custom_pos/static/src/xml/clear_all_button.xml',
        ]
    },


    'demo': [],

    'installable': True,
    'application': False,
    'auto_install': False,

}
