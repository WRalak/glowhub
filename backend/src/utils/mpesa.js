const axios = require('axios');
const crypto = require('crypto');

class MpesaService {
  constructor() {
    this.baseUrl = process.env.MPESA_ENVIRONMENT === 'production' 
      ? 'https://api.safaricom.co.ke' 
      : 'https://sandbox.safaricom.co.ke';
    
    this.consumerKey = process.env.MPESA_CONSUMER_KEY;
    this.consumerSecret = process.env.MPESA_CONSUMER_SECRET;
    this.passkey = process.env.MPESA_PASSKEY;
    this.shortcode = process.env.MPESA_SHORTCODE;
    this.callbackUrl = process.env.MPESA_CALLBACK_URL;
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  // Get access token
  async getAccessToken() {
    if (this.accessToken && this.tokenExpiry > Date.now()) {
      return this.accessToken;
    }

    try {
      const auth = Buffer.from(`${this.consumerKey}:${this.consumerSecret}`).toString('base64');
      
      const response = await axios.get(`${this.baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
        headers: {
          Authorization: `Basic ${auth}`
        }
      });

      this.accessToken = response.data.access_token;
      this.tokenExpiry = Date.now() + (response.data.expires_in * 1000) - 60000; // Subtract 1 minute for safety
      
      return this.accessToken;
    } catch (error) {
      console.error('Error getting M-Pesa access token:', error.response?.data || error.message);
      throw new Error('Failed to get M-Pesa access token');
    }
  }

  // Generate password for STK push
  generatePassword() {
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3);
    const password = Buffer.from(`${this.shortcode}${this.passkey}${timestamp}`).toString('base64');
    return { password, timestamp };
  }

  // STK Push - Lipa Na M-Pesa Online
  async stkPush(phone, amount, accountRef, description) {
    try {
      const token = await this.getAccessToken();
      const { password, timestamp } = this.generatePassword();
      
      // Format phone number (remove + and leading 0)
      let formattedPhone = phone.replace('+', '').replace(/^0/, '254');
      if (!formattedPhone.startsWith('254')) {
        formattedPhone = `254${formattedPhone}`;
      }

      const requestData = {
        BusinessShortCode: this.shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: amount,
        PartyA: formattedPhone,
        PartyB: this.shortcode,
        PhoneNumber: formattedPhone,
        CallBackURL: this.callbackUrl,
        AccountReference: accountRef,
        TransactionDesc: description
      };

      const response = await axios.post(
        `${this.baseUrl}/mpesa/stkpush/v1/processrequest`,
        requestData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return {
        success: true,
        data: response.data,
        checkoutRequestID: response.data.CheckoutRequestID,
        merchantRequestID: response.data.MerchantRequestID
      };
    } catch (error) {
      console.error('STK Push error:', error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data || error.message
      };
    }
  }

  // Check STK Push status
  async checkStkStatus(checkoutRequestID) {
    try {
      const token = await this.getAccessToken();
      const { password, timestamp } = this.generatePassword();

      const requestData = {
        BusinessShortCode: this.shortcode,
        Password: password,
        Timestamp: timestamp,
        CheckoutRequestID: checkoutRequestID
      };

      const response = await axios.post(
        `${this.baseUrl}/mpesa/stkpushquery/v1/query`,
        requestData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Check STK status error:', error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data || error.message
      };
    }
  }

  // C2B Register URL
  async registerUrls() {
    try {
      const token = await this.getAccessToken();

      const requestData = {
        ShortCode: this.shortcode,
        ResponseType: 'Completed',
        ConfirmationURL: `${process.env.BASE_URL}/api/payments/mpesa-c2b-confirmation`,
        ValidationURL: `${process.env.BASE_URL}/api/payments/mpesa-c2b-validation`
      };

      const response = await axios.post(
        `${this.baseUrl}/mpesa/c2b/v1/registerurl`,
        requestData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Register URL error:', error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data || error.message
      };
    }
  }

  // Process M-Pesa callback
  processCallback(data) {
    try {
      const callbackData = {
        merchantRequestID: data.Body.stkCallback.MerchantRequestID,
        checkoutRequestID: data.Body.stkCallback.CheckoutRequestID,
        resultCode: data.Body.stkCallback.ResultCode,
        resultDesc: data.Body.stkCallback.ResultDesc,
        amount: null,
        mpesaReceiptNumber: null,
        transactionDate: null,
        phoneNumber: null
      };

      // Check if payment was successful
      if (callbackData.resultCode === 0) {
        const callbackMetadata = data.Body.stkCallback.CallbackMetadata;
        if (callbackMetadata && callbackMetadata.Item) {
          callbackMetadata.Item.forEach(item => {
            if (item.Name === 'Amount') {
              callbackData.amount = item.Value;
            } else if (item.Name === 'MpesaReceiptNumber') {
              callbackData.mpesaReceiptNumber = item.Value;
            } else if (item.Name === 'TransactionDate') {
              callbackData.transactionDate = item.Value;
            } else if (item.Name === 'PhoneNumber') {
              callbackData.phoneNumber = item.Value;
            }
          });
        }
      }

      return callbackData;
    } catch (error) {
      console.error('Error processing callback:', error);
      return null;
    }
  }

  // Generate HMAC signature for webhook validation
  generateHMACSignature(data) {
    const hmac = crypto.createHmac('sha256', this.passkey);
    hmac.update(JSON.stringify(data));
    return hmac.digest('hex');
  }
}

module.exports = new MpesaService();