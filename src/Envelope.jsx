export default function Envelope({ phase, sealRef, noteRef, onOpen }) {
  return (
    <section className="cover grid flex-1 items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]" hidden={phase === 'reading'}>
      <div className="cover-copy">
        <div className="flourish" aria-hidden="true"><i /><span>✧</span><i /></div>
        <h1>Một lá thư <em>dành cho Anh.</em></h1>
      </div>

      <div className="delivery mx-auto flex w-full flex-col items-center">
        <div className="envelope" data-opening={phase === 'opening' ? '' : undefined}>
          <div className="envelope-back paper" aria-hidden="true" />
          <div ref={noteRef} className="sliding-note paper" aria-hidden="true"><span>Gửi Anh</span></div>
          <div className="envelope-front" aria-hidden="true">
            <i className="fold-left paper" /><i className="fold-right paper" /><i className="fold-bottom paper" />
          </div>
          <div className="envelope-flap" aria-hidden="true"><i className="paper" /></div>
          <div className="binding" aria-hidden="true">
            <span className="twine" /><span className="twine-tail" />
            <img className="lavender" src="/assets/lavender.webp" alt="" width="480" height="480" />
          </div>
          <button
            ref={sealRef}
            className="seal"
            type="button"
            aria-label="Mở thư bằng con dấu Boo"
            aria-expanded={phase !== 'sealed'}
            aria-controls="letter-view"
            onClick={onOpen}
          >
            <span className="seal-face" aria-hidden="true">Boo</span>
          </button>
        </div>
      </div>
    </section>
  );
}
