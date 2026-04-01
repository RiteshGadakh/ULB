const LoaderText = () => {
    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                margin: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "#fff",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 999,
                flexDirection: 'column',
            }}
        >
            <div className="loader">
                <div className="loading-wide">
                    <div className="l1 color"></div>
                    <div className="l2 color"></div>
                    <div className="e1 color animation-effect-light"></div>
                    <div className="e2 color animation-effect-light-d"></div>
                    <div className="e3 animation-effect-rot">X</div>
                    <div className="e4 color animation-effect-light"></div>
                    <div className="e5 color animation-effect-light-d"></div>
                    <div className="e6 animation-effect-scale">*</div>
                    <div className="e7 color"></div>
                    <div className="e8 color"></div>
                </div>
            </div>
            {/* Adjusted text styling */}
            <div style={{
                marginTop: '55px',     // space between animation and text
                textAlign: 'center',
                fontSize: '16px',
                color: '#333',
                maxWidth: '300px',     // optional: wraps nicely
                lineHeight: '1.5',
            }}>
                संत सेवालाल महाराज बंजारा-लबाना तांडा समृद्धी योजना
            </div>
        </div>
    );
};
export default LoaderText;