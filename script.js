var eboard = [
  {name:"Claudia Rosa C’2008", role:"President", photo:"photos/claudia-rosa.jpg",
   bio:"Claudia Rosa serves as President of the National Association of Spelman College Alumnae, Boston Chapter (NAASC Boston), bringing a deep commitment to sisterhood, service, and community impact. Her alumnae leadership journey includes serving as Community Service Chair for NAASC New York and Recruiting Lead for NAASC Boston before stepping into her current role as Chapter President. During her tenure, she has championed chapter growth and financial sustainability, initiated fundraising efforts on Martha’s Vineyard Undaunted, and helped strengthen opportunities for alumnae engagement. She is also proud to have spearheaded the relaunch of the Blueprint Conference for Girls, a signature Sisterhood STEM initiative inspiring young girls through innovation, mentorship, and hands-on learning. Claudia is passionate about building meaningful partnerships, advancing the Spelman legacy, and creating lasting opportunities for the next generation.",
   link:"https://www.linkedin.com/in/crldg", linkText:"LinkedIn"},
  {name:"Elizabeth Mitchell C’2001", role:"Vice President", photo:"photos/elizabeth-mitchell.jpg",
   bio:["Elizabeth Mitchell serves as the Accounting Manager at the Chapter 13 Trustee’s Office in Boston, Massachusetts, where she has dedicated 20 years of service. In addition to her professional responsibilities, she is a commissioned Massachusetts Notary Public.","Elizabeth holds a Juris Doctor from Massachusetts School of Law, a Master of Business Administration from American InterContinental University, and a Bachelor’s degree in French from Spelman College. Her educational background reflects her commitment to lifelong learning and her diverse interests in law, business, and leadership.","Beyond her professional accomplishments, Elizabeth is deeply committed to civic engagement, community advocacy, and neighborhood revitalization. She previously held an executive leadership position with the Greater Four Corners Action Coalition, an organization dedicated to advancing neighborhood stabilization, regional equity, public safety, environmental justice, and transit equity. She also served on the Board of Directors of Four Corners Main Street.","Currently, Elizabeth serves as Co-Chair of the United Neighborhood Association, a civic organization focused on strengthening and improving the Four Corners community through advocacy, collaboration, and community engagement. She also serves as Vice President of the Boston Area Chapter of the National Alumnae Association of Spelman College.","Outside of her professional and civic commitments, Elizabeth enjoys spending quality time with her fiancé and two daughters, gardening, reading, cooking, and traveling to the beautiful island of Barbados. She especially values time spent with family and friends.","At the heart of Elizabeth’s work is a genuine passion for bringing people together, building meaningful partnerships, and creating positive, lasting change. She believes that strong communities are built through collaboration, advocacy, and the collective commitment of the people who call them home."]},
  {name:"Kerri-Lynne Kellam C’2009", role:"Treasurer", photo:"photos/kerri-lynne-kellam.jpg",
   bio:["Kerri-Lynne N. Kellam is a healthcare executive, community leader, and proud Spelman College alumna. She holds a Bachelor of Arts in Psychology from Spelman College and a Master of Public Health in Health Policy and Administration from the University of Illinois Chicago.","With more than 15 years of healthcare leadership experience, she currently serves as an Executive Officer within the U.S. Department of Veterans Affairs, supporting regional executive leadership, strategic planning, organizational transformation, and healthcare operations. She also serves as President of the National Association of Health Services Executives (NAHSE) Greater Boston Chapter, President of the Roxbury Weston Preschool Board of Directors, and in various leadership roles at New Hope Baptist Church.","As Treasurer, Kerri-Lynne is committed to financial stewardship, strengthening sisterhood, supporting scholarship initiatives, and advancing the chapter’s long-term sustainability and its impact throughout Greater Boston.","A devoted wife and mother of three daughters, she is passionate about mentorship, health equity, community service, and creating opportunities for the next generation of Black women."]},
  {name:"Dr. Ashley S. Porter C’2013", role:"Corresponding Secretary", photo:"photos/ashley-porter.jpg",
   bio:"As Corresponding Secretary of the National Association of Spelman College Alumnae, Boston Chapter (NAASC Boston), Dr. Ashley S. Porter is deeply committed to fostering sisterhood, strengthening alumnae engagement, and advancing the Spelman legacy through meaningful connections and community impact. Through her leadership, she has helped cultivate opportunities for connection and celebration, creating sisterly gatherings such as Petals of Legacy and spearheading Sistersgiving, both of which celebrate the bonds, traditions, and shared experiences of Spelman women. She has also prioritized strengthening chapter communications and engagement by revitalizing the chapter newsletter, creating another avenue to keep alumnae informed, connected, and engaged. In addition, she has played an active role in supporting the fundraising and programming efforts behind key chapter initiatives, including the Blueprint Conference for Girls, Juneteenth celebrations, and the chapter’s Martha’s Vineyard events. Passionate about bringing women together around a shared purpose, Dr. Porter believes that intentional spaces for fellowship, service, and collaboration are essential to sustaining the legacy of sisterhood and creating lasting impact for generations to come."}
];

var chairs = [
  {name:"Charlotte Frazier C’1995", role:"Membership Chair", photo:""},
  {name:"Margaret Asante, ESQ C'2012", role:"Parliamentarian", photo:"photos/margaret-asante.jpg"}
];

var past = [
  ["Martha’s Vineyard Undaunted", [["2026","Dr. Kenya S. Andrews & Dr. Stefany Brenton"],["2025","Claudia Rosa"],["2024","Claudia Rosa"]]],
  ["Blueprint Conference for Girls", [["2026","Dr. Christine Slaughter & Mira Donaldson"]]]
];

var dlg = document.getElementById("bio-dialog");

function paras(b) { return Array.isArray(b) ? b : [b]; }

function openBio(p) {
  var box = dlg.querySelector(".bio-body");
  box.textContent = "";
  var h = document.createElement("h2");
  h.id = "bio-title";
  h.textContent = p.name;
  var r = document.createElement("p");
  r.className = "bio-role";
  r.textContent = p.role;
  box.append(h, r);
  paras(p.bio).forEach(function (t) {
    var e = document.createElement("p");
    e.textContent = t;
    box.appendChild(e);
  });
  if (p.link) {
    var a = document.createElement("a");
    a.href = p.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = p.linkText;
    var w = document.createElement("p"); w.appendChild(a); box.appendChild(w);
  }
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
}

function card(p) {
  var d = document.createElement("article");
  d.className = "person";
  var initials = p.name.split(" ").slice(0, 2).map(function (s) { return s[0]; }).join("");
  var ph = document.createElement(p.bio ? "button" : "div");
  ph.className = "photo";
  if (p.bio) {
    ph.type = "button";
    ph.setAttribute("aria-label", "Read bio of " + p.name);
    ph.addEventListener("click", function () { openBio(p); });
  }
  ph.textContent = initials;
  if (p.photo) {
    var im = new Image();
    im.alt = p.bio ? "" : "Portrait of " + p.name;
    im.onload = function () { ph.textContent = ""; ph.appendChild(im); };
    im.src = p.photo;
  }
  var h = document.createElement("h3");
  h.textContent = p.name;
  var r = document.createElement("p");
  r.textContent = p.role;
  d.append(ph, h, r);
  // if (p.bio) {
  //   var hint = document.createElement("p");
  //   hint.className = "hint";
  //   hint.textContent = "Click photo for bio";
  //   d.appendChild(hint);
  // }
  return d;
}

eboard.forEach(function (p) { document.getElementById("eboard").appendChild(card(p)); });
chairs.forEach(function (p) { document.getElementById("chairs").appendChild(card(p)); });

var pl = document.getElementById("past");
if (pl) past.forEach(function (g) {
  var h = document.createElement("h3"); h.textContent = g[0] + ":";
  var ul = document.createElement("ul"); ul.className = "objectives";
  g[1].forEach(function (x) {
    var li = document.createElement("li"); li.textContent = x[0] + ": " + x[1]; ul.appendChild(li);
  });
  pl.append(h, ul);
});

if (dlg) {
  dlg.querySelector(".bio-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
}
