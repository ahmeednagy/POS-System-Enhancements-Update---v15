odoo.define('custom_pos.hiden_clear_button', function (require) {
    'use strict';

    // ==============================================================================================
    //                                  منطقة الاستيراد (Imports)
    // ==============================================================================================

    // models: مكتبة الموديلات الأساسية لنقاط البيع.
    // بنحتاجها عشان نعدل على الـ PosModel ونضيف حقول جديدة.
    const models = require('point_of_sale.models');


    // ==============================================================================================
    //                                  تحميل الحقول (Load Fields)
    // ==============================================================================================

    // load_fields: دالة بتسمح لنا نضيف حقول من الداتابيز لل POS Session.
    // هنا بنقول لـ Odoo: لما تحمل موديل 'pos.config'، هات معاك الحقل 'visible_backspace_btn'.
    // عشان نقدر نستخدمه جوه الـ JS (مثلاً this.env.pos.config.visible_backspace_btn).
    models.load_fields('pos.config', ['visible_backspace_btn']);


    // ==============================================================================================
    //                                  تعديل الموديل (Model Extension)
    // ==============================================================================================

    // حفظ النسخة الأصلية من PosModel (ال Prototype) عشان نقدر نستدعي الدوال الأصلية لو احتجنا (Super).
    var _super_posmodel = models.PosModel.prototype;

    // عمل توسعة (Extension) لموديل نقطة البيع الأساسي (PosModel).
    // بنعيد تعريف دوال موجودة أو بنضيف دوال جديدة.
    models.PosModel = models.PosModel.extend({

        // ------------------------------------------------------------------------------------------
        // دالة تحميل بيانات السيرفر (Load Server Data)
        // ------------------------------------------------------------------------------------------
        // الدالة دي مسؤولة عن تحميل البيانات الأساسية أول ما الـ POS يفتح.
        load_server_data: function () {
            // بنحفظ الـ context الحالي (this) في متغير self عشان نستخدمه جوه الـ Promise.
            var self = this;

            // 1. استدعاء الدالة الأصلية (Super Call)
            // لازم ننادي على الدالة الأصلية عشان البيانات العادية تتحمل وميكسرش السيستم.
            return _super_posmodel.load_server_data.apply(this, arguments).then(function () {

                // 2. منطقنا المخصص (Custom Logic)
                // بعد ما البيانات الأصلية تتحمل، بنعمل شيك لو الإعدادات (config) موجودة.
                if (self.config) {

                    // بننسخ قيمة الحقل 'visible_backspace_btn' من الإعدادات ونحطها مباشرة في الـ PosModel.
                    // ده بيسهل الوصول ليها في ملفات الـ XML والـ Components التانية.
                    self.visible_backspace_btn = self.config.visible_backspace_btn;
                }
            });
        },
    });
});


// ==============================================================================================
//                                  أكواد مرجعية (Reference Snippets)
//              (الأكواد التالية معطلة وتستخدم كأمثلة لطرق مختلفة)
// ==============================================================================================
/*
   الطريقة الحديثة (OWL & Registries) - Odoo 16+ Style
   دي الطريقة الجديدة لعمل نفس اللي فوق ده، بس باستخدام الـ Classes والـ Registries.
   مفيدة لو ناوي تحدث الموديول لإصدارات أحدث من Odoo.
*/

// ______________________________________________________________________________________________

/*
    // تعريف الموديول بطريقة الـ Assets الجديده (في Odoo 16+)
    // /** @odoo-module **/

// const { PosGlobalState } = require('point_of_sale.models');
// const Registries = require('point_of_sale.Registries');

// // تعريف كلاس جديد بيورث من PosGlobalState
// const PosButtonRestrict = (PosGlobalState) => class PosButtonRestrict extends PosGlobalState {

//     // دالة معالجة البيانات المحملة
//     async _processData(loadedData){
//         // استدعاء الدالة الأصلية
//         await super._processData(...arguments);

//         // تعيين القيمة من البيانات المحملة
//         this.visible_backspace_btn = loadedData['visible_backspace_btn'];
//     }
// }

// // تسجيل التعديل في الريجستري
// Registries.Model.extend(PosGlobalState, PosButtonRestrict);

// return PosButtonRestrict;
// ______________________________________________________________________________________________
