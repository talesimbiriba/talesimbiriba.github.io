---
layout: default
title: Publications
permalink: /publications/
description: Search journal articles, conference and workshop papers, and abstracts by Tales Imbiriba and collaborators.
---
<section class="wrap section">
  <div class="heading"><h1>Publications</h1><a href="{{ site.scholar }}">Google Scholar ↗</a></div>
  <p class="summary">{{ site.data.publications | where: 'type', 'Journal' | size }} journal articles · {{ site.data.publications | where: 'type', 'Conference' | size }} conference and workshop papers · {{ site.data.publications | where: 'type', 'Abstract' | size }} abstracts</p>
  <form id="filters" role="search" hidden>
    <label>Search publications<input type="search" placeholder="Title, author, or venue" id="query"></label>
    <label>Type<select id="type">
      <option value="">All types</option><option value="Journal">Journal articles</option>
      <option value="Conference">Conference and workshop papers</option><option value="Abstract">Abstracts</option>
    </select></label>
    <label>Year<select id="year">
      <option value="">All years</option>
      {% assign years = site.data.publications | map: 'year' | uniq %}
      {% for y in years %}<option>{{ y }}</option>{% endfor %}
    </select></label>
    <button type="reset">Clear</button>
  </form>
  <p id="count" role="status"></p>
  {% for p in site.data.publications %}
    {% include paper.html %}
  {% endfor %}
</section>
<script defer src="/assets/search.js"></script>
