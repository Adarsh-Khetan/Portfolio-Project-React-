

const Hero = () => {

    return (

        <main className="hero-section main">

            <div className="container grid grid-two-cols">

                <div className="hero-content">

                    <h1 className="heading-xl">
                        I am a  Passionate Developer
                    </h1>

                    <p className="paragraph">
                        Hi, I am Adarsh Khetan, a passionate programmer and developer.
                        I am always eager to learn and take on new challenges that help me grow.
                        Welcome to my portfolio website.
                    </p>
                </div>
                
                <div className="hero-image">
                    <img
                        src="/images/pic.jpeg"
                        alt="profile pic"
                        className="banner-image"
                    />
                </div>
            </div>
        </main>
    );
};

export default Hero 