
        function showPage(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Scroll to top
            window.scrollTo(0, 0);
        }

        function submitForm(event) {
            event.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Thank you ${name}! Your message has been received. We'll get back to you soon!`);
            
            // Reset form
            event.target.reset();
        }