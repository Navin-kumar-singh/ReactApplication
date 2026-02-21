export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "calc(100vh - 70px)", minHeight: 500, maxHeight: 800 }}
    >
      <video
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="https://edunext-main-storage-cf.edunexttechnologies.com/appleglobal/school___static/1765857619963_DJI_0360.jpg"
      >
        <source
          src="https://resources.edunexttechnologies.com/web-data/appleglobal/video/main_banner_ags_new_002.mp4"
          type="video/mp4"
        />
      </video>
    </section>
  );
}
