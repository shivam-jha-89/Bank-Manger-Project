// Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Change profile photo
    const changePhotoBtn = document.getElementById('changePhotoBtn');
    const photoInput = document.getElementById('photoInput');
    const profileImage = changePhotoBtn.previousElementSibling;

    changePhotoBtn.addEventListener('click', () => {
      photoInput.click();
    });

    photoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
          profileImage.src = event.target.result;
        };
        reader.readAsDataURL(file);
      }
    });

    // Set default date inputs to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('transferDate').value = today;
    document.getElementById('paymentDate').value = today;
    document.getElementById('dobKYC').value = today;

    // Helper function to toggle button loading state
    function setLoading(button, isLoading) {
      const spinner = button.querySelector('svg');
      const textSpan = button.querySelector('span');
      if (isLoading) {
        spinner.classList.remove('hidden');
        textSpan.classList.add('opacity-70');
        button.disabled = true;
      } else {
        spinner.classList.add('hidden');
        textSpan.classList.remove('opacity-70');
        button.disabled = false;
      }
    }

    // Transfer form submission with transition
    document.getElementById('transferForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = document.getElementById('transferSubmitBtn');
      setLoading(submitBtn, true);

      // Simulate processing delay with transition
      setTimeout(() => {
        alert('Transfer request submitted successfully!');
        this.reset();
        this.querySelector('#transferDate').value = today;
        setLoading(submitBtn, false);
      }, 2000);
    });

    // Payment form submission with transition
    document.getElementById('paymentForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = document.getElementById('paymentSubmitBtn');
      setLoading(submitBtn, true);

      // Simulate processing delay with transition
      setTimeout(() => {
        alert('Bill payment submitted successfully!');
        this.reset();
        this.querySelector('#paymentDate').value = today;
        setLoading(submitBtn, false);
      }, 2000);
    });

    // Profile form submission with transition
    document.getElementById('profileForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = this.querySelector('button[type="submit"]');
      setLoading(submitBtn, true);

      setTimeout(() => {
        alert('Profile updated successfully!');
        setLoading(submitBtn, false);
      }, 1500);
    });

    // Support form submission with transition
    document.getElementById('supportForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = this.querySelector('button[type="submit"]');
      setLoading(submitBtn, true);

      setTimeout(() => {
        alert('Support message sent! We will get back to you soon.');
        this.reset();
        setLoading(submitBtn, false);
      }, 1500);
    });

    // KYC form submission with transition
    document.getElementById('kycForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = document.getElementById('kycSubmitBtn');
      setLoading(submitBtn, true);

      // Simulate processing delay with transition
      setTimeout(() => {
        alert('KYC submitted successfully! We will review your documents shortly.');
        this.reset();
        document.getElementById('dobKYC').value = today;
        setLoading(submitBtn, false);
      }, 2500);
    });

    // QR Code Scanner Setup
    let html5QrcodeScanner;
    const qrResult = document.getElementById('qr-result');
    const stopScanBtn = document.getElementById('stopScanBtn');

    function onScanSuccess(decodedText, decodedResult) {
      // Handle the scanned code as you like, for demo just show in textarea
      qrResult.value = decodedText;
      // Optionally stop scanning after first successful scan
      if (html5QrcodeScanner) {
        html5QrcodeScanner.stop().then(() => {
          stopScanBtn.disabled = true;
        }).catch((err) => {
          console.error('Failed to stop scanning.', err);
        });
      }
    }

    function onScanFailure(error) {
      // console.warn(`QR scan error: ${error}`);
      // No action needed on scan failure for now
    }

    function startScanner() {
      if (!html5QrcodeScanner) {
        html5QrcodeScanner = new Html5Qrcode("qr-reader");
      }
      html5QrcodeScanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: 250
        },
        onScanSuccess,
        onScanFailure
      ).then(() => {
        stopScanBtn.disabled = false;
      }).catch((err) => {
        alert("Unable to start QR scanner: " + err);
      });
    }

    stopScanBtn.addEventListener('click', () => {
      if (html5QrcodeScanner) {
        html5QrcodeScanner.stop().then(() => {
          stopScanBtn.disabled = true;
          qrResult.value = "";
        }).catch((err) => {
          alert("Failed to stop scanner: " + err);
        });
      }
    });

    // Start scanner when QR Scanner section is in view or on page load
    // For simplicity, start on page load
    window.addEventListener('load', () => {
      startScanner();
    });