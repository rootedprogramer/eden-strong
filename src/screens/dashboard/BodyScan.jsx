import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { COLORS, FONTS } from '../../brand/tokens';

// The body scan is its own page (public/lab/body-scan) because it runs the
// camera, the body finder and the 3D view. This opens it in the right colors
// and figure for the app; its "Back to the app" link returns to /dashboard.
export default function BodyScan() {
  const { edition } = useOutletContext() || {};
  useEffect(() => {
    window.location.assign(`/lab/body-scan/index.html?brand=${encodeURIComponent(edition?.id || 'women')}`);
  }, [edition?.id]);
  return (
    <div style={{ padding: '40px 24px', textAlign: 'center', fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute }}>
      Opening body scan…
    </div>
  );
}
