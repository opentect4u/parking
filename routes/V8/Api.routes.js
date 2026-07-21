const express = require('express');
const { register, login, test, change_password, check_report_password, logout } = require('../../controller/api/V8/Auth.controller');
const { checkedToken } = require('../../middleware/ApiAuthChecked.middleware');
const { vehicle_list } = require('../../controller/api/V8/Vehicle.controller');
const { general_settings, receipt_setting, rate_dtls_list, gst_list, fixed_rate_dtls_list, my_shift, fixed_rate_dtls_list_old } = require('../../controller/api/V8/Master.controller');
const { car_in, search_car, out_pass, car_in_fixed, car_advance_amount, car_in_out, car_out_pass } = require('../../controller/api/V8/CarInCarOut.controller');
const { vehicle_wise, detail_report, shift_wise, operator_wise, unbilled, dashboard, shift_wise_report } = require('../../controller/api/V8/ReportApi.controller');
const { app_update } = require('../../controller/api/V8/AppUpdate');
const Api=express.Router();

Api.post('/auth/register', register);
Api.post('/auth/login', login);
Api.post('/auth/logout', logout);
Api.post('/auth/change_password',checkedToken, change_password);
Api.post('/auth/testtoken',checkedToken, test);
Api.post('/auth/check_report_password',checkedToken,check_report_password);


Api.post('/vehicle/list',checkedToken, vehicle_list);

Api.post('/master/general_settings',checkedToken, general_settings);
Api.post('/master/receipt_setting',checkedToken, receipt_setting);
Api.post('/master/rate_dtls_list',checkedToken, rate_dtls_list);
Api.post('/master/fixed_rate_dtls_list',checkedToken, fixed_rate_dtls_list);
Api.post('/master/fixed_rate_dtls_list_old',checkedToken, fixed_rate_dtls_list_old); // for vpark
Api.post('/master/gst_list',checkedToken, gst_list);
Api.post('/master/my_shift',checkedToken, my_shift);


Api.post('/car/car_in',checkedToken, car_in);
Api.post('/car/car_in_fixed',checkedToken, car_in_fixed);
Api.post('/car/search_car',checkedToken, search_car); // change only for vpark

Api.post('/car/car_advance_amount',checkedToken, car_advance_amount);


Api.post('/car/out_pass',checkedToken, out_pass);
Api.post('/car/car_out_pass',checkedToken, car_out_pass); // for v park

Api.post('/car/car_in_out',checkedToken,car_in_out);


Api.get('/report/dashboard',checkedToken, dashboard);
Api.post('/report/unbilled',checkedToken, unbilled);
Api.post('/report/vehicle_wise',checkedToken, vehicle_wise);
Api.post('/report/detail_report',checkedToken, detail_report);
// Api.post('/report/shift_wise',checkedToken, shift_wise);
Api.post('/report/shift_wise',checkedToken, shift_wise_report);
Api.post('/report/operator_wise',checkedToken, operator_wise);


Api.post('/report/shift_wise_report',checkedToken, shift_wise_report);






// Api.post('/auth/testtoken',checkedToken, test);

Api.post('/appupdate', app_update);


module.exports = {Api};