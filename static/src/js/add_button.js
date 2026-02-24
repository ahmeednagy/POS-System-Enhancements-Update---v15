odoo.define('custom_pos.AddCustomButton', function (require) {
   'use strict';

   // ==============================================================================================
   //                                  منطقة الاستيراد (Imports)
   // ==============================================================================================

   const PosComponent = require('point_of_sale.PosComponent');
   const ProductScreen = require('point_of_sale.ProductScreen');
   const { useListener } = require('web.custom_hooks');
   const Registries = require('point_of_sale.Registries');
   const core = require('web.core')
   var _t = core._t

   // ==============================================================================================
   //                                  تعريف الكلاس (Class Definition)
   // ==============================================================================================

   class AddCustomButton extends PosComponent {

      setup() {
         super.setup();
         useListener('click', this.sample_button_click);
      }

      async sample_button_click() {

         // ######################################################################################
         //                                  الكود النشط (Active Code)
         // ######################################################################################

         // مثال بسيط لاستدعاء RPC وعرض النتيجة في Selection Popup
         var multi_lang = await this.rpc({
            route: '/pos/rpc/example',
            params: {}
         })

         var multi_lang_list = [];
         multi_lang.forEach(function (value) {
            multi_lang_list.push({
               'id': value.id,
               'label': value.name,
               'item': value
            })
         })

         console.log('multi_lang_list==>', multi_lang_list)

         var { confirmed, payload: selectionOption } = await this.showPopup('SelectionPopup', {
            title: 'Active Lang',
            list: multi_lang_list
         })

         console.log('confirmed=>', confirmed)
         console.log('selectionOption=>', selectionOption)


         // ######################################################################################
         //                                  أكواد مرجعية (Reference Snippets)
         // ######################################################################################
         // يحتوي هذا القسم على أمثلة جاهزة للاستخدام لأنواع مختلفة من النوافذ والعمليات.
         // يمكنك فك التعليق (Uncomment) عن الجزء الذي تريده لاستخدامه.
         // ######################################################################################


         // ______________________________________________________________________________________________
         //
         // 1. Direct Model Call (استدعاء مباشر للموديل)
         // ______________________________________________________________________________________________
         // يستخدم لجلب بيانات من قاعدة البيانات مباشرة بدون الحاجة لـ Controller خاص.
         /*
         
         var result = await this.rpc({
             'model': 'res.partner',  // اسم الموديل هنا
             'method': 'search_read', // اسم الدالة
             'args':[[], ['id', 'name', 'code']] // الدومين والحقول المطلوبة
         })
         
         */


         // ______________________________________________________________________________________________
         //
         // 2. Controller Call with Loop (استدعاء كنترولر مع تكرار)
         // ______________________________________________________________________________________________
         // استدعاء دالة بايثون مخصصة وعمل Loop على النتائج.
         /*

         var result = await this.rpc({
             route: '/pos/rpc/example',
             params: {}
         })
     
         result.forEach(function(value){
             console.log('value===>', value)
         })

         */


         // ______________________________________________________________________________________________
         //
         // 3. Error Popup (نافذة الخطأ)
         // ______________________________________________________________________________________________
         // نافذة بسيطة لعرض رسالة خطأ للمستخدم وزر "موافق" فقط.
         /*

         await this.showPopup('ErrorPopup', {
             title: 'Error Message',
             body: 'The simple error message screen',
         });

         */


         // ______________________________________________________________________________________________
         //
         // 4. Confirm Popup (نافذة التأكيد)
         // ______________________________________________________________________________________________
         // نافذة بها خيارين (نعم / لا) لتأكيد إجراء معين.
         /*

         const { confirmed } = await this.showPopup('ConfirmPopup', {
             title: this.env._t('Confirm Popup'),
             body: this.env._t('Are you sure want to continue'),
             confirmText: _t('Yes'),
             cancelText: _t('No')
         });
         
         if(confirmed){
             console.log('User said Yes');
         } else {
             console.log('User said No');
         }

         */


         // ______________________________________________________________________________________________
         //
         // 5. Offline Error Popup (نافذة خطأ الاتصال)
         // ______________________________________________________________________________________________
         // تستخدم عادة عند فشل الاتصال بالسيرفر، مع خيارات لإخفاء النافذة أو تكرار المحاولة.
         /*

         // if (some_condition) {
             await this.showPopup('OfflineErrorPopup', {
                 title: 'Connection Error',
                 body: "Unable to connect to the server.",
             });
         // } else {
         //     throw error;
         // }

         */


         // ______________________________________________________________________________________________
         //
         // 6. Selection Popup (نافذة الاختيار من قائمة)
         // ______________________________________________________________________________________________
         // عرض قائمة من الخيارات للمستخدم ليختار منها واحداً.
         /*

         const { confirmed, payload: selectionOption } = await this.showPopup('SelectionPopup', {
             title: 'Select an Option',
             list: [
                 {'id': 1, 'label': 'Option 1', 'item': 'Value 1'},
                 {'id': 2, 'label': 'Option 2', 'item': 'Value 2'},
                 {'id': 3, 'label': 'Option 3', 'item': 'Value 3'},
             ],
         })
         
         if (confirmed) {
             console.log('Selected:', selectionOption);
         }

         */


         // ______________________________________________________________________________________________
         //
         // 7. Close POS Popup (نافذة إغلاق نقطة البيع)
         // ______________________________________________________________________________________________
         // عرض ملخص الاغلاق الحالي.
         /*

         const info = await this.env.pos.getClosePosInfo();
         this.showPopup('ClosePosPopup', {
             info: info,
             keepBehind: true
         })
         console.log('Close Info:', info)

         */

         // ______________________________________________________________________________________________

      }
   }

   // ==============================================================================================
   //                                  ضبط الإعدادات (Configuration)
   // ==============================================================================================

   AddCustomButton.template = 'AddButtonTemp';

   ProductScreen.addControlButton({
      component: AddCustomButton,
      condition: function () {
         return true;
      }
   });

   Registries.Component.add(AddCustomButton);

   return AddCustomButton;
});