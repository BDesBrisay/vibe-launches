const link = document.querySelector(location.hash === '#feedback' ? '#feedback' : '#app');
location.replace(link.href);
