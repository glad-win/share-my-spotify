import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Tab, Tabs, Image, Toast } from "react-bootstrap";
import {
  ArrowDownCircleFill,
  Copy,
  PatchQuestionFill,
} from "react-bootstrap-icons";
import Link from "next/link";

const TOP_TRACKS_ENDPOINT = "https://api.spotify.com/v1/me/top/tracks";

const TopTrack = ({ token }) => {
  const [activeTimeRange, setActiveTimeRange] = useState("short_term");
  const [showToast, setShowToast] = useState(false);

  const { data, fetchNextPage, hasNextPage, isLoading } = useInfiniteQuery({
    queryKey: ["topTracks", activeTimeRange],
    queryFn: ({ pageParam = 0 }) =>
      fetch(
        `${TOP_TRACKS_ENDPOINT}?limit=5&offset=${pageParam}&time_range=${activeTimeRange}`,
        { headers: { Authorization: `Bearer ${token}` } },
      ).then((res) => res.json()),
    getNextPageParam: (lastPage) =>
      lastPage.next ? lastPage.offset + lastPage.limit : undefined,
    enabled: !!token,
  });

  const tracks = data?.pages.flatMap((page) => page.items) ?? [];

  const handleTabChange = (timeRange) => {
    if (timeRange === activeTimeRange) return;
    setActiveTimeRange(timeRange);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(
      tracks.map((t) => `${t.name}-${t.artists[0].name}`).join("\n"),
    );
    setShowToast(true);
  };

  const renderItems = () => {
    if (!token) {
      return (
        <>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="d-flex align-items-center mb-3">
              <PatchQuestionFill size={50} style={{ marginRight: "40px" }} />
              <p className="mb-0">Track unavailable.</p>
            </div>
          ))}
          <p>
            <Link href="/login" legacyBehavior>
              <a style={{ textDecoration: "none", color: "#1DB954" }}>Login </a>
            </Link>
            to view top tracks.
          </p>
        </>
      );
    }

    if (isLoading) return <p>Loading...</p>;

    if (!tracks.length) return <p>No data</p>;

    return tracks.map((item, index) => (
      <div key={index} className="d-flex align-items-center mb-3">
        {item.album.images.length > 0 && (
          <Image
            src={item.album.images[0].url}
            alt={item.name}
            width={70}
            height={70}
            className="rounded-circle"
            style={{ marginRight: "40px" }}
          />
        )}
        <p className="mb-0" style={{ color: "#212529" }}>
          <b>Track: </b> {item.name} <br />
          <b>Artist: </b> {item.artists[0].name} <br />
        </p>
      </div>
    ));
  };

  const tabContent = (
    <>
      {renderItems()}
      {hasNextPage && (
        <div className="d-flex align-items-center justify-content-between">
          <div
            onClick={() => fetchNextPage()}
            style={{ cursor: "pointer", color: "#1DB954" }}>
            <ArrowDownCircleFill size={30} />
          </div>
          <div onClick={handleCopy} style={{ cursor: "pointer", color: "#1DB954" }}>
            <Copy size={20} />
          </div>
        </div>
      )}
    </>
  );

  return (
    <>
      <div className="content-container">
        <Tabs
          id="topTracksTabs"
          activeKey={activeTimeRange}
          onSelect={handleTabChange}
          className="mb-3">
          <Tab
            eventKey="short_term"
            title={<span style={{ color: "#212529" }}>4 weeks</span>}>
            {tabContent}
          </Tab>
          <Tab
            eventKey="medium_term"
            title={<span style={{ color: "#212529" }}>6 months</span>}>
            {tabContent}
          </Tab>
          <Tab
            eventKey="long_term"
            title={<span style={{ color: "#212529" }}>1 year</span>}>
            {tabContent}
          </Tab>
        </Tabs>
      </div>
      <Toast
        onClose={() => setShowToast(false)}
        show={showToast}
        delay={3000}
        autohide
        style={{
          position: "fixed",
          top: "67px",
          right: "20px",
          zIndex: 9999,
        }}>
        <Toast.Header>
          <strong className="me-auto">Message</strong>
          <small>Now</small>
        </Toast.Header>
        <Toast.Body>{`Clipboard updated with ${tracks.length} tracks`}</Toast.Body>
      </Toast>
    </>
  );
};

export default TopTrack;
