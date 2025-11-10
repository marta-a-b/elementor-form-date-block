// Elementor Form - Prevents selecting today or tomorrow in date picker
<script>
document.addEventListener('DOMContentLoaded', function() {
  const dateInput = document.querySelector('input[type="date"]');
  if (dateInput) {
    const today = new Date();
    today.setDate(today.getDate() + 2); // block today and tomorrow
    const minDate = today.toISOString().split('T')[0];
    dateInput.min = minDate;
  }
});
</script>
