/**
 * Chest X-ray Disease Detection System
 * Client-side JavaScript for enhanced interactivity
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== Image Upload and Preview ====================
    const imageInput = document.getElementById('xray_image');
    const imagePreview = document.getElementById('imagePreview');
    const imagePreviewContainer = document.getElementById('imagePreviewContainer');
    const removeImageBtn = document.getElementById('removeImage');
    const uploadForm = document.getElementById('uploadForm');
    const submitBtn = document.getElementById('submitBtn');

    // Handle file input change
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            const uploadPlaceholder = document.querySelector('.upload-placeholder');
            
            if (file) {
                // Validate file type
                const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
                if (!allowedTypes.includes(file.type)) {
                    showAlert('Please select a valid image file (PNG, JPG, or JPEG).', 'error');
                    imageInput.value = '';
                    return;
                }
                
                // Validate file size (16MB max)
                const maxSize = 16 * 1024 * 1024; // 16MB in bytes
                if (file.size > maxSize) {
                    showAlert('File size exceeds 16MB. Please select a smaller image.', 'error');
                    imageInput.value = '';
                    return;
                }
                
                // Read and display the image
                const reader = new FileReader();
                
                reader.onload = function(event) {
                    imagePreview.src = event.target.result;
                    if (uploadPlaceholder) uploadPlaceholder.style.display = 'none';
                    imagePreviewContainer.style.display = 'block';
                    
                    // Smooth fade-in animation
                    imagePreviewContainer.style.opacity = '0';
                    setTimeout(() => {
                        imagePreviewContainer.style.transition = 'opacity 0.5s ease';
                        imagePreviewContainer.style.opacity = '1';
                    }, 10);
                };
                
                reader.onerror = function() {
                    showAlert('Error reading the file. Please try again.', 'error');
                };
                
                reader.readAsDataURL(file);
            }
        });
    }

    // Handle remove image button
    if (removeImageBtn) {
        removeImageBtn.addEventListener('click', function() {
            const uploadPlaceholder = document.querySelector('.upload-placeholder');
            imageInput.value = '';
            imagePreviewContainer.style.display = 'none';
            if (uploadPlaceholder) uploadPlaceholder.style.display = 'block';
            imagePreview.src = '';
        });
    }

    // ==================== Form Validation ====================
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            let isValid = true;
            let errorMessage = '';

            // Get form values
            const name = document.getElementById('name').value.trim();
            const age = parseInt(document.getElementById('age').value);
            const gender = document.getElementById('gender').value;
            const file = imageInput.files[0];

            // Validate name
            if (name.length < 2) {
                isValid = false;
                errorMessage = 'Please enter a valid full name (at least 2 characters).';
            }

            // Validate age
            if (isNaN(age) || age < 0 || age > 150) {
                isValid = false;
                errorMessage = 'Please enter a valid age (0-150).';
            }

            // Validate gender
            if (!gender) {
                isValid = false;
                errorMessage = 'Please select a gender.';
            }

            // Validate file upload
            if (!file) {
                isValid = false;
                errorMessage = 'Please select an X-ray image to upload.';
            }

            // If validation fails, prevent submission
            if (!isValid) {
                e.preventDefault();
                showAlert(errorMessage, 'error');
                return false;
            }

            // Show loading state
            if (submitBtn) {
                submitBtn.disabled = true;
                const btnText = submitBtn.querySelector('.btn-text');
                const btnLoading = submitBtn.querySelector('.btn-loading');
                if (btnText) btnText.style.display = 'none';
                if (btnLoading) btnLoading.style.display = 'inline-block';
            }

            return true;
        });
    }

    // ==================== Form Input Enhancements ====================
    
    // Auto-capitalize name input
    const nameInput = document.getElementById('name');
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            this.value = this.value.split(' ')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                .join(' ');
        });
    }

    // Age input validation (prevent negative numbers and decimals)
    const ageInput = document.getElementById('age');
    if (ageInput) {
        ageInput.addEventListener('input', function() {
            // Remove any non-digit characters
            this.value = this.value.replace(/[^0-9]/g, '');
            
            // Ensure value is within range
            if (parseInt(this.value) > 150) {
                this.value = '150';
            }
        });
    }

    // ==================== Alert System ====================
    
    /**
     * Display a custom alert message
     * @param {string} message - The message to display
     * @param {string} type - The type of alert ('error', 'success', 'info')
     */
    function showAlert(message, type = 'info') {
        // Check if there's already an alert
        const existingAlert = document.querySelector('.custom-alert');
        if (existingAlert) {
            existingAlert.remove();
        }

        // Create alert element
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show custom-alert`;
        alertDiv.style.position = 'fixed';
        alertDiv.style.top = '20px';
        alertDiv.style.right = '20px';
        alertDiv.style.zIndex = '9999';
        alertDiv.style.minWidth = '300px';
        alertDiv.style.maxWidth = '500px';
        alertDiv.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';

        const icon = type === 'error' ? 'exclamation-triangle' : 
                     type === 'success' ? 'check-circle' : 'info-circle';

        alertDiv.innerHTML = `
            <i class="bi bi-${icon}-fill me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;

        document.body.appendChild(alertDiv);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            alertDiv.classList.remove('show');
            setTimeout(() => alertDiv.remove(), 300);
        }, 5000);
    }

    // ==================== Drag and Drop Support ====================
    
    if (imageInput) {
        const dropZone = imageInput.parentElement;

        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, preventDefaults, false);
            document.body.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        // Highlight drop zone when dragging over it
        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, highlight, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, unhighlight, false);
        });

        function highlight(e) {
            dropZone.classList.add('border-primary');
            dropZone.style.backgroundColor = '#eff6ff';
        }

        function unhighlight(e) {
            dropZone.classList.remove('border-primary');
            dropZone.style.backgroundColor = '';
        }

        // Handle dropped files
        dropZone.addEventListener('drop', handleDrop, false);

        function handleDrop(e) {
            const dt = e.dataTransfer;
            const files = dt.files;

            if (files.length > 0) {
                imageInput.files = files;
                // Trigger change event
                const event = new Event('change', { bubbles: true });
                imageInput.dispatchEvent(event);
            }
        }
    }

    // ==================== Smooth Scroll for Alerts ====================
    
    // Auto-dismiss Bootstrap alerts
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });

    // ==================== Results Page Enhancements ====================
    
    // Animate progress bars on results page
    const progressBars = document.querySelectorAll('.progress-bar');
    if (progressBars.length > 0) {
        // Animate progress bars after page load
        setTimeout(() => {
            progressBars.forEach((bar, index) => {
                setTimeout(() => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 50);
                }, index * 200);
            });
        }, 300);
    }

    // ==================== Console Info ====================
    
    console.log('%c🏥 Chest X-ray Disease Detection System', 
        'color: #2563eb; font-size: 16px; font-weight: bold;');
    console.log('%cVersion: 1.0.0', 'color: #64748b;');
    console.log('%cStatus: Ready for ML Model Integration', 'color: #10b981;');
});

// ==================== Utility Functions ====================

/**
 * Format file size to human-readable format
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
