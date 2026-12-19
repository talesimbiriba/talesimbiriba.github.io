---
layout: default
featured: [smoother, active, clustered, potter2026temporal]
---
<div class="hero">
  <div class="wrap profile">
    <div class="identity">
      <h1>Tales Imbiriba</h1>
      <p class="role">Assistant Professor of Computer Science<br>University of Massachusetts Boston</p>
    </div>
    <img class="portrait" src="/assets/tales-imbiriba.jpg" width="702" height="900" alt="Tales Imbiriba">
    <div class="intro">
      <p>I founded and direct the <a href="{{ site.lab }}/">PRISM Lab</a> at UMass Boston. My students and I study how to combine physical models with data to estimate what we can’t measure directly, adapt to changing conditions, and make decisions under uncertainty.</p>
      <p>I use Bayesian inference and statistical signal processing to study problems in navigation, wearable sensing, physiology, and satellite imaging.</p>
      <div class="links"><a class="button" href="/docs/CV_Imbiriba.pdf">CV <span>(PDF)</span> ↓</a><a href="mailto:{{ site.email }}">{{ site.email }}</a><a href="{{ site.scholar }}">Google Scholar ↗</a><a href="{{ site.github_profile }}">GitHub ↗</a></div>
    </div>
  </div>
</div>
<section class="wrap section">
  <div class="heading"><h2>Research directions</h2><a href="/research/">Explore all projects →</a></div>
  <div class="directions">
    {% for d in site.data.directions %}
    <a href="/research/#{{ d.id }}">
      <img src="{{ d.image }}" alt="{{ d.alt }}">
      <h3>{{ d.title }}</h3>
      <p>{{ d.brief }}</p>
    </a>
    {% endfor %}
  </div>
</section>
<section class="tint">
  <div class="wrap section">
    <div class="heading"><h2>Selected papers</h2><a href="/publications/">All publications →</a></div>
    {% for id in page.featured %}
      {% assign p = site.data.publications | where: 'id', id | first %}
      {% include paper.html %}
    {% endfor %}
  </div>
</section>
<section class="wrap section split">
  <div>
    <h2>Background</h2>
    <p>I joined UMass Boston in September 2024. At Northeastern University, I was an assistant research professor in Electrical and Computer Engineering and a senior research scientist at the Institute for Experiential AI.</p>
    <p>I earned my PhD in electrical engineering at Universidade Federal de Santa Catarina (UFSC) in Florianópolis, Brazil, in 2016. I did postdoctoral research at UFSC (2017–2019) and Northeastern (2019–2021). I earned my bachelor’s and master’s degrees at Universidade Federal do Pará.</p>
    <a href="{{ site.faculty }}">UMass Boston faculty profile ↗</a>
  </div>
  <div>
    <h2>Teaching and service</h2>
    <p>I teach Neural Networks and Computer Vision and advise graduate and undergraduate students in the <a href="{{ site.lab }}/people/">Probabilistic Intelligent Systems and Machine Learning (PRISM) Lab</a>.</p>
    <p>I serve as an associate editor of <em>IEEE Transactions on Aerospace and Electronic Systems</em> and organize the Computer Science department’s research seminar series at UMass Boston.</p>
    <a href="/teaching/">Courses and mentoring →</a>
  </div>
</section>
