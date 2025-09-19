function editData() {
  const fields = ['nama', 'umur', 'hobi', 'email'];

  fields.forEach(field => {
    const current = document.getElementById(field).textContent;
    const updated = prompt(`Ubah ${field.charAt(0).toUpperCase() + field.slice(1)}:`, current);
    if (updated !== null && updated.trim() !== '') {
      document.getElementById(field).textContent = updated;
    }
  });
}
