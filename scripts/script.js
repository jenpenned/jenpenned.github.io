$(document).ready(function(){

  function renderCards(items, targetSelector) {
    const html = items.map(item => {
      const mediaTag = item.video
        ? `<video onloadedmetadata="this.muted = true" playsinline autoplay muted loop aria-label="${item.alt}"><source src="${item.video}" type="video/mp4"></video>`
        : `<img src="${item.media}" class="img-responsive ${item.imgClass || ''}" alt="${item.alt}"/>`;

      const outletCheck = item.outlet || item.tag || "";
      const skillPills = item.skills && item.skills.length
        ? `<div class="skills">${item.skills.map(s => `<span>${s}</span>`).join("")}</div>`
        : "";

      const safeUrl = item.url || "#";
      const linkAttrs = safeUrl.startsWith("http") ? `target="_blank" rel="noopener"` : "";

      return `
        <div class="item">
          <div class="imageContainer">
            <a href="${safeUrl}" ${linkAttrs}>${mediaTag}</a>
          </div>
          <div class="blurbContainer card-meta">
            ${outletCheck ? `<span class="outlet">${outletCheck}</span>` : ''}
            <h3 class="hed"><a href="${item.url}" target="_blank" rel="noopener">${item.title}</a></h3>
            ${item.caption ? `<p class="caption">${item.caption}</p>` : ''}
            <div class="skills">${skillPills}</div>
          </div>
        </div>
      `;
    }).join("");

    $(targetSelector).html(html);
  }

  renderCards(projects, "#work");
  renderCards(playProjects, "#play-grid");

  $(document).on('mouseup', 'a, video, img, button', function() {
    this.blur();
    if (document.activeElement) {
      document.activeElement.blur();
    }
  });

  function showWork() {
    $("nav li").removeClass('selected');
    $("#workButton").addClass('selected');
    $("#work-view").show();
    $("#play").hide();
  }

  function showPlay() {
    $("nav li").removeClass('selected');
    $("#playButton").addClass('selected');
    $("#play").show();
    $("#work-view").hide();
  }

  $("#workButton").on('click', showWork);
  $("#playButton").on('click', showPlay);

  // opes Play tab automatically when arriving via index.html#play (aka from sketchbook.html)
  if (window.location.hash === "#play") {
    showPlay();
  }



});
