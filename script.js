// Correct PIN
        const CORRECT_PIN = '180907';
        
        // Get DOM elements
        const pinInputs = document.querySelectorAll('.pin-input');
        const keypadBtns = document.querySelectorAll('.keypad-btn');
        const clearBtn = document.getElementById('clearBtn');
        const submitBtn = document.getElementById('submitBtn');
        const errorMessage = document.getElementById('errorMessage');
        const successMessage = document.getElementById('successMessage');
        
        let currentInputIndex = 0;
        pinInputs[0].classList.add('active');
        pinInputs.forEach((input, index) => {
            input.addEventListener('click', () => {
                currentInputIndex = index;
                updateActiveInput();
            });
            
            input.addEventListener('input', (e) => {
                if (e.target.value) {
                    moveToNextInput();
                }
            });
            
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value) {
                    moveToPrevInput();
                }
            });
        });
        
        // Keypad functionality
        keypadBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const value = btn.getAttribute('data-value');
                if (currentInputIndex < pinInputs.length) {
                    pinInputs[currentInputIndex].value = value;
                    moveToNextInput();
                }
            });
        });
        
        // Clear button
        clearBtn.addEventListener('click', () => {
            pinInputs.forEach(input => {
                input.value = '';
            });
            currentInputIndex = 0;
            updateActiveInput();
            errorMessage.textContent = '';
        });
        
        // Submit button
        submitBtn.addEventListener('click', validatePin);
        
        // Helper functions
        function moveToNextInput() {
            if (currentInputIndex < pinInputs.length - 1) {
                currentInputIndex++;
                updateActiveInput();
            }
        }
        
        function moveToPrevInput() {
            if (currentInputIndex > 0) {
                currentInputIndex--;
                updateActiveInput();
            }
        }
        
        function updateActiveInput() {
            pinInputs.forEach((input, index) => {
                if (index === currentInputIndex) {
                    input.classList.add('active');
                    input.focus();
                } else {
                    input.classList.remove('active');
                }
            });
        }
        
        function validatePin() {
            const enteredPin = Array.from(pinInputs).map(input => input.value).join('');
            
            if (enteredPin.length !== 6) {
                showError('Please enter a 6-digit PIN');
                return;
            }
            
            if (enteredPin === CORRECT_PIN) {
                showSuccess();
                //delay waktu
                setTimeout(() => {
                    window.location.href = 'gift.html'; // go to another page
                }, 1000);
            } else {
                showError('Incorrect PIN. Please try again.');
                pinInputs.forEach(input => {
                    input.classList.add('shake');
                    setTimeout(() => {
                        input.classList.remove('shake');
                    }, 500);
                });
            }
        }
        
        function showError(message) {
            errorMessage.textContent = message;
            successMessage.classList.remove('show');
        }
        
        function showSuccess() {
            errorMessage.textContent = '';
            successMessage.classList.add('show');
            submitBtn.classList.add('bg-green-500', 'hover:bg-green-600');
        }