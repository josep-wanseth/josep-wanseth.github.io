// Plays each game clip while it is on screen, and pauses it when it is not.
// People who ask their system for less motion only see clips they start.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.clip').forEach(clip => {
  const video = clip.querySelector('video');
  const name = video.getAttribute('aria-label');
  const button = document.createElement('button');
  button.type = 'button';
  clip.append(button);

  let stopped = calm; // true when the visitor does not want this clip to play
  const label = () => {
    button.className = video.paused ? 'play' : 'pause';
    button.setAttribute('aria-label', (video.paused ? 'Play: ' : 'Pause: ') + name);
  };
  const play = () => video.play().catch(label);

  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  button.addEventListener('click', () => {
    stopped = !video.paused;
    stopped ? video.pause() : play();
  });
  label();

  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) video.pause();
    else if (!stopped) play();
  }, { threshold: 0.4 }).observe(clip);
});
