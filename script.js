function openResume() {
  window.open('my_resume.pdf', '_blank');
}
function getProject() {
  alert('Thanks for your interest! This feature will be available soon.');
}
document.querySelectorAll('nav a').forEach(anchor=>{
  anchor.addEventListener('click',function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});
