---
layout: default
title: Research
permalink: /research/
description: Physics-guided learning, adaptive probabilistic models and decisions under uncertainty, from navigation and physiology to satellite imaging.
---
<div class="wrap section">
  <h1>Research</h1>
  <p class="lead">How can we learn about an evolving system when we can observe only part of it and know only some of the equations that govern it?</p>
  <nav class="jump" aria-label="Research topics">
    <a href="#physics">Physics-guided learning</a><a href="#adaptive">Adaptation</a><a href="#decisions">Decision-making</a>
    <a href="#health">Health</a><a href="#environment">Remote sensing</a><a href="#navigation">Navigation and radar</a><a href="#estimation">Signal processing</a>
  </nav>
  {% for d in site.data.directions %}
    <section class="project" id="{{ d.id }}">
      <div>
        <h2>{% if d.id == 'decisions' %}Learning and decision-making under uncertainty{% else %}{{ d.title }}{% endif %}</h2>
        {{ d.text | markdownify }}
        {% include references.html ids=d.papers %}
      </div>
      <figure>
        {% if d.id == 'decisions' %}<a href="/assets/active-jammer-path-planning.jpg"><img src="/assets/active-jammer-path-planning.jpg" alt="Sensing paths through an urban area"></a>
        <figcaption>Possible paths for a receiver collecting measurements of radio interference.</figcaption>
        {% else %}<a href="{{ d.image }}"><img src="{{ d.image }}" alt="{{ d.alt }}"></a>
        <figcaption>{{ d.caption }}</figcaption>{% endif %}
      </figure>
    </section>
  {% endfor %}
  {% for area in site.data.projects %}
    <section id="{{ area.id }}">
      <h2 class="area">{{ area.title }}</h2>
      {% for proj in area.projects %}
        <article class="project">
          <div>
            <h3>{{ proj.title }}</h3>
            {{ proj.text | markdownify }}
            {% include references.html ids=proj.papers %}
          </div>
          <a href="/figs/{{ proj.image }}"><img loading="lazy" src="/figs/{{ proj.image }}" alt="{{ proj.alt }}"></a>
        </article>
      {% endfor %}
    </section>
  {% endfor %}
  <a href="{{ site.lab }}/research/">Research at the PRISM Lab ↗</a>
</div>
