odoo.define('custom_pos.ClearAll', function (require) {
   'use strict';

   // ==============================================================================================
   //                                  منطقة الاستيراد (Imports)
   // ==============================================================================================

   const PosComponent = require('point_of_sale.PosComponent');
   const ProductScreen = require('point_of_sale.ProductScreen');
   const { useListener } = require('web.custom_hooks');
   const Registries = require('point_of_sale.Registries');

   // ==============================================================================================
   //                                  تعريف الكلاس (Class Definition)
   // ==============================================================================================

   class ClearAll extends PosComponent {
      setup() {
         super.setup();
         useListener('click', this.clear_button_click);
      }

      // ------------------------------------------------------------------------------------------
      // دالة حذف جميع المنتجات (Clear All Function)
      // ------------------------------------------------------------------------------------------
      async clear_button_click() {
         console.log('Clear Button Clicked');

         // 1. جلب الأوردر الحالي
         var current_order = this.env.pos.get_order();

         // التأكد من وجود أوردر
         if (current_order) {

            // 2. جلب جميع خطوط المنتجات (OrderLines)
            // الصح هو استخدام الدالة .get_orderlines() لترجع مصفوفة المنتجات.
            var order_lines = current_order.get_orderlines();

            // 3. حذف المنتجات
            // بنعمل filter عشان نتأكد إن في قصفوفة (احتياطي) وبعدين Loop للحذف.
            // لاحظ إننا بنستخدم order_lines اللي جبناها بالدالة الصح.
            order_lines
               .filter(line => line.get_product()) // فلتر (اختياري، للتأكد من وجود منتج)
               .forEach(single_line => current_order.remove_orderline(single_line)); // حذف السطر
         }
      }
   }

   // ==============================================================================================
   //                                  ضبط الإعدادات (Configuration)
   // ==============================================================================================

   ClearAll.template = 'ClearAllButton';

   ProductScreen.addControlButton({
      component: ClearAll,
      condition: function () {
         return true;
      }
   });

   Registries.Component.add(ClearAll);

   return ClearAll;
});