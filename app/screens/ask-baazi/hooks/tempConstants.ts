export const DATA_RESPONSE =
    {
      data: {
        'status': 'success',
        'api_version': '1.0.0',
        'api_code': 1,
        'response': {
          'data': {
            'title': 'What would you like to do?',
            'display_type': 'HOME_TRAY',
            'records': [
              {
                'title': 'Analysed Tagged Hands',
                'next_url': '/v1/sensei/analyze-tag-hands/list',
                'onSelectionProps': { 'type': 'text', 'data': 'Analyze Tag Hands' }
              },
              {
                'question_id': 1,
                'title': 'What is VPIP?',
                'onSelectionProps': { 'type': 'text', 'data': 'What is VPIP' },
                'answer': [
                  {
                    'data': 'VPIP is the number of times you take any of these as your first action preflop- CALL/RAISE/ALL-IN, provided you are not in the Big Blind position.'
                  },
                  {
                    'data': 'Note 1: If you opt for straddle and successfully complete the action, then it will be counted in your VPIP and PFR. Note 2: If you are in the Big Blind position, then the actions will be case specific- Case 1: If your first preflop action is CHECK, then it will NOT be counted in your VPIP. Case 2: If your first preflop action is RAISE, then it will be counted in your VPIP.'
                  }
                ],
                'record_date': '2023-10-20'
              },
              {
                'question_id': 14,
                'title': 'What is win rate?',
                'onSelectionProps': { 'type': 'text', 'data': 'What is win rate?' },
                'answer': [
                  {
                    'data': 'Win rate = (Profit in Big Blind / Number of hands dealt) * 100'
                  },
                  {
                    'data': 'E.g.: Let\'s say, you join a 25/50 cash table with buy-in of ₹5,000. You exit that table with a buy-out of ₹10,000 after being dealt 50 hands. Your profit will be ₹10,000 - ₹5,000 = ₹5,000 Profit in BB will be 5000/50 = 100 (In a 25/50 table, BB or Big Blind is 50) Win rate = (100/50) * 100 = 200 BB / 100 hands.'
                  }
                ],
                'record_date': '2023-10-20'
              }
            ]
          }
        }
      }
    }
