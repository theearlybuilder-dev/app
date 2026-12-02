/* CareerSim payments — thin front-end wrapper around Razorpay Standard Checkout.
 *
 * Usage (the paywall UI will call this later):
 *   CareerSimPay.start('report', {
 *     onSuccess: (res) => { ... unlock ... },
 *     onError:   (err) => { ... show message ... },
 *     onDismiss: () => { ... user closed the modal ... },
 *   });
 *
 * Valid productIds (priced server-side in api/create-order.js):
 *   report, sims_3, sims_4, sims_5, sims_6, sims_all
 *
 * The browser never sees an amount it can tamper with — it sends a productId,
 * the server returns a real Razorpay order_id, and the server re-verifies the
 * signature before anything counts as paid.
 */
(function () {
  function getUid() {
    try {
      var u = window.EB && typeof window.EB.currentUser === 'function'
        ? window.EB.currentUser()
        : null;
      return u && u.uid ? u.uid : null;
    } catch (e) { return null; }
  }

  function getProfile() {
    try {
      var u = window.EB && typeof window.EB.currentUser === 'function'
        ? window.EB.currentUser()
        : null;
      return {
        name: (u && (u.displayName || u.name)) || '',
        email: (u && u.email) || '',
      };
    } catch (e) { return { name: '', email: '' }; }
  }

  function post(url, payload) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {}),
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (data) {
        return { status: r.status, ok: r.ok, data: data };
      });
    });
  }

  function start(productId, opts) {
    opts = opts || {};
    var onSuccess = opts.onSuccess || function () {};
    var onError = opts.onError || function (err) {
      try { alert('Payment problem: ' + (err && err.message ? err.message : err)); } catch (e) {}
    };
    var onDismiss = opts.onDismiss || function () {};

    if (typeof window.Razorpay !== 'function') {
      return onError({ message: 'Checkout failed to load. Check your connection and retry.' });
    }

    // 1) Ask the server to create a real order for this product. For a sim
    //    tier we pass the exact sims being bought; the server validates the
    //    count and locks them into the order.
    post('/api/create-order', { productId: productId, uid: getUid(), simIds: opts.simIds, coupon: opts.coupon, includeReport: opts.includeReport === true })
      .then(function (r) {
        if (!r.ok) {
          return onError({ message: 'Could not start checkout (' + (r.data.error || r.status) + ').' });
        }
        var order = r.data;
        var profile = getProfile();

        // 2) Open the Razorpay modal against that order.
        var rzp = new window.Razorpay({
          key: order.key_id,
          order_id: order.order_id,
          amount: order.amount,
          currency: order.currency,
          name: 'The Early Builder',
          description: order.label,
          image: '/logo.png',
          prefill: { name: profile.name, email: profile.email },
          theme: { color: '#6250d6' },
          modal: {
            ondismiss: function () { onDismiss(); },
          },
          handler: function (resp) {
            // 3) Payment done in the browser — re-verify on the server before
            //    we believe it.
            post('/api/verify-payment', {
              razorpay_order_id: resp.razorpay_order_id,
              razorpay_payment_id: resp.razorpay_payment_id,
              razorpay_signature: resp.razorpay_signature,
            }).then(function (v) {
              if (v.ok && v.data && v.data.verified) {
                onSuccess({ productId: productId, payment_id: resp.razorpay_payment_id });
              } else {
                onError({ message: 'We could not verify that payment. You were not charged for an unverified order — contact support if money left your account.' });
              }
            }).catch(function () {
              onError({ message: 'Payment verification failed to reach the server. Please retry.' });
            });
          },
        });

        rzp.on('payment.failed', function (resp) {
          var d = (resp && resp.error) || {};
          onError({ message: d.description || 'Payment failed. Please try again.', code: d.code });
        });

        rzp.open();
      })
      .catch(function () {
        onError({ message: 'Network error starting checkout. Please retry.' });
      });
  }

  // Redeem a FREE coupon: no Razorpay, no charge. The server validates the code
  // and grants the unlock, then we signal success exactly like a paid flow.
  function redeemFree(productId, opts) {
    opts = opts || {};
    var onSuccess = opts.onSuccess || function () {};
    var onError = opts.onError || function (err) {
      try { alert('Could not redeem code: ' + (err && err.message ? err.message : err)); } catch (e) {}
    };

    post('/api/redeem-coupon', {
      productId: productId,
      uid: getUid(),
      simIds: opts.simIds,
      coupon: opts.coupon,
      includeReport: opts.includeReport === true,
    }).then(function (r) {
      if (r.ok && r.data && r.data.granted) {
        onSuccess({ productId: productId, free: true });
      } else {
        var err = (r.data && r.data.error) || r.status;
        var msg = err === 'sign_in_required'
          ? 'Please sign in first, then enter the code.'
          : 'Could not redeem that code (' + err + ').';
        onError({ message: msg });
      }
    }).catch(function () {
      onError({ message: 'Network error redeeming code. Please retry.' });
    });
  }

  window.CareerSimPay = { start: start, redeemFree: redeemFree };
})();
