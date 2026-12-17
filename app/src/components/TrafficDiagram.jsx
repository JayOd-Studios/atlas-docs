import { Badge } from "@/components/ui/badge";

function Status({ status }) {
  return (
    <Badge variant="outline" className={`status-pill status-${status}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </Badge>
  );
}

// Static status sequence for the traffic move. States match the releases list
// output: only `live` and `retired` are used.
export default function TrafficDiagram() {
  return (
    <figure className="traffic-diagram">
      <ol className="traffic-seq">
        <li className="traffic-step">
          <span className="traffic-num" aria-hidden="true">
            01
          </span>
          <div className="traffic-main">
            <span className="traffic-kicker">Previous release</span>
            <span className="traffic-line">
              <code>rel_71ba0</code>
              <Status status="live" />
              <span className="traffic-detail">serves 100% of production traffic</span>
            </span>
          </div>
        </li>
        <li className="traffic-step traffic-step-check">
          <span className="traffic-num" aria-hidden="true">
            02
          </span>
          <div className="traffic-main">
            <span className="traffic-kicker">Readiness check</span>
            <span className="traffic-line">
              <code>GET https://quiet-otter.atlas.run/health</code>
              <span className="traffic-arrow" aria-hidden="true">
                →
              </span>
              <span className="sr-only"> returns </span>
              <code>200 OK</code>
              <span className="traffic-detail">before any traffic moves</span>
            </span>
          </div>
        </li>
        <li className="traffic-step">
          <span className="traffic-num" aria-hidden="true">
            03
          </span>
          <div className="traffic-main">
            <span className="traffic-kicker">New release</span>
            <span className="traffic-line">
              <code>rel_8f21c</code>
              <Status status="live" />
              <span className="traffic-detail">serves 100% of production traffic</span>
            </span>
          </div>
        </li>
        <li className="traffic-step">
          <span className="traffic-num" aria-hidden="true">
            04
          </span>
          <div className="traffic-main">
            <span className="traffic-kicker">Old release</span>
            <span className="traffic-line">
              <code>rel_71ba0</code>
              <Status status="retired" />
              <span className="traffic-detail">addressable for rollback</span>
            </span>
          </div>
        </li>
      </ol>
      <figcaption className="traffic-caption">
        Traffic moves from <code>rel_71ba0</code> to <code>rel_8f21c</code> only
        after the readiness check returns 200 OK.{" "}
        <code>atlas releases list</code> shows the same two releases: one live,
        one retired.
      </figcaption>
    </figure>
  );
}
