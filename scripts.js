
document.addEventListener("DOMContentLoaded", function () {
  const jobList = document.getElementById("job-list");
  const filter = document.getElementById("job-filter");

  function loadJobs(category) {
    jobList.innerHTML = "Loading...";
    fetch("https://api.rss2json.com/v1/api.json?rss_url=https://remoteok.com/remote-jobs.rss")
      .then(res => res.json())
      .then(data => {
        jobList.innerHTML = "";
        data.items.forEach(item => {
          if (category === "all" || item.title.toLowerCase().includes(category)) {
            const li = document.createElement("li");
            li.innerHTML = `<a href="${item.link}" target="_blank">${item.title}</a>`;
            jobList.appendChild(li);
          }
        });
      });
  }

  filter.addEventListener("change", () => loadJobs(filter.value));
  loadJobs("all");
});
