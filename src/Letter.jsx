export default function Letter({ hidden, headingRef, onClose }) {
  return (
    <section id="letter-view" className="letter-view mx-auto w-full" hidden={hidden}>
      <article className="letter paper relative">
        <img className="letter-lavender" src="/assets/lavender.webp" alt="" width="480" height="480" />
        <div className="letter-content relative">
          <p className="eyebrow letter-label">Thư mời tốt nghiệp</p>
          <h1 ref={headingRef} tabIndex={-1}>Yêu dấu của em.</h1>
          <div className="letter-body">
            <p>Cảm ơn Anh vì đã xuất hiện ở một hành trình vô cùng đặt biệt này của em.</p>
            <p>Đây là khoảng khắc em khép lại hành trình 4 năm ở giảng đường Đại học và cũng là lúc em phải bước đi tiếp ở 1 hành trình mới của bản thân mình. Sự xuất hiện của anh như 1 món quà cho hành trình này, em cảm thấy vô cùng biết ơn và hạnh phúc. Ngày em mặc áo cử nhân là ngày em cảm thấy hạnh phúc nhất và trọn vẹn hơn khi có cả sự hiện diện của những người em yêu thương, hơn hết là sự hiện diện đặt biệt của Anh. Hi vọng Anh sẽ cùng em viết tiếp hành trình này thật trọn vẹn và rực rỡ.</p>
            <p>Cảm ơn vì đã đồng hành cùng em ở chặng cuối này, trân trọng nhau ở hiện tại và hi vọng chúng ta sẽ xuất hiện ở tương lai của nhau.</p>
          </div>
          <p className="sign-off">Thương anh!</p>
        </div>
      </article>
      <div className="mt-6 flex justify-center">
        <button className="quiet-button" type="button" onClick={onClose}>
          <span className="mail-icon" aria-hidden="true" /> Gấp thư lại
        </button>
      </div>
    </section>
  );
}
