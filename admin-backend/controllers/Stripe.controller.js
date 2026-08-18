import stripePackage from "stripe";

const stripe = stripePackage(
  "sk_test_51NUyR0FsxAjpkkqqfZqp0qxOak5z9YiPoYkHBpU0gpukOaV5sGIaQVVwdrXUXkSHRXglb5dp0M2z4CErVJTuYExf008KKJ83Zy"
); // Replace 'YOUR_STRIPE_SECRET_KEY' with your actual Stripe secret key

const createPaymentIntent = async (req, res) => {
  try {
    console.log("req.body", req.body);
    const paymentIntent = await stripe.paymentIntents.create({
      amount: req.body.amount,
      currency: req.body.currency,
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.json({ paymentIntent: paymentIntent.client_secret, success: true });
  } catch (e) {
    console.error("Error", e);
    res.status(400).json({
      error: e.message,
      success: false,
    });
  }
};

const createConnectAccount = async (req, res) => {
  try {
    // Check if request body is empty
    if (!req.body) {
      return res.status(400).json({ error: "Request body is empty." });
    }

    // Destructure accountID and email from the request body
    const { accountID, email } = req.body;

    let account;

    if (accountID === undefined) {
      // Create a new Stripe Connect account
      account = await stripe.accounts.create({
        type: "custom",
        email: email,
        country: "GB",
        capabilities: {
          card_payments: { requested: true },
          transfers: { requested: true },
        },
      });
    } else {
      // Retrieve an existing Stripe Connect account
      account = await stripe.accounts.retrieve(accountID);
    }

    // Create account links for onboarding
    const accountLinks = await stripe.accountLinks.create({
      account: account.id,
      refresh_url: "https://techout.app/",
      return_url: "https://techout.app/",
      type: "account_onboarding",
    });

    // Return the account information and links as JSON response
    res.json({ account, accountLinks });
  } catch (error) {
    console.error("Error:", error);

    // Handle errors by returning an appropriate error response
    res
      .status(500)
      .json({ error: "An error occurred while processing the request." });
  }
};

const sendPayment = async (req, res) => {
  try {
    const { adminSecretKey, recipientAccountId, amount, currency } = req.body;
    // Set the Stripe API key to the admin's secret key
    if (!req.body) {
      return res.status(500).send("error");
    }
    // stripe.setApiKey(adminSecretKey);

    // Create a transfer to send the payment
    const transfer = await stripe.transfers.create({
      amount: amount,
      currency: currency, // Replace with the desired currency
      destination: recipientAccountId, // Account ID of the recipient
    });

    // Check if the transfer was successful
    if (transfer.status === "paid") {
      return res.json({
        success: true,
        message: `Payment of ${amount} ${currency} sent successfully to ${recipientAccountId}.`,
      });
    } else {
      return res.json({
        success: false,
        message: "Payment failed.",
      });
    }
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

export { createPaymentIntent, createConnectAccount, sendPayment };
