$(document).ready(function(){

  function renderWork(items) {
    const html = items.map(item => {
      const mediaTag = item.video
        ? `<video onloadedmetadata="this.muted = true" playsinline autoplay muted loop aria-label="${item.alt}"><source src="${item.video}" type="video/mp4"></video>`
        : `<img src="${item.media}" class="img-responsive ${item.imgClass || ''}" alt="${item.alt}"/>`;

      const skillPills = item.skills.map(s => `<span>${s}</span>`).join("");

      return `
        <div class="item">
          <div class="imageContainer">
            <a href="${item.url}" target="_blank" rel="noopener">${mediaTag}</a>
          </div>
          <div class="blurbContainer card-meta">
            <span class="outlet">${item.outlet}</span>
            <h3 class="hed"><a href="${item.url}" target="_blank" rel="noopener">${item.title}</a></h3>
            ${item.caption ? `<p class="caption">${item.caption}</p>` : ''}
            <div class="skills">${skillPills}</div>
          </div>
        </div>
      `;
    }).join("");

    $("#work").html(html);
  }

  renderWork(projects);

  $("#workButton").on('click', function(){
    $("nav li").removeClass('selected');
    $(this).addClass('selected');
    $("#work").css('display', 'grid');
    $("#play, #about").hide();
  });

  $("#playButton").on('click', function(){
    $("nav li").removeClass('selected');
    $(this).addClass('selected');
    $("#play").show();
    $("#work, #about").hide();
  });

  $("#aboutButton").on('click', function(){
    $("nav li").removeClass('selected');
    $(this).addClass('selected');
    $("#about").show();
    $("#work, #play").hide();
  });

});
