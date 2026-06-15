import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Search from "./pages/Search";
import Home from "./pages/Home";
import Rules from "./pages/Rules";
import Positions from "./pages/Positions";
import Tactics from "./pages/Tactics";
import Quiz from "./pages/Quiz";
import Game from "./pages/Game";
import Analysis from "./pages/Analysis";
import MyPage from "./pages/MyPage";
import Settings from "./pages/Settings";
import Dictionary from "./pages/Dictionary";
import Players from "./pages/Players";
import Coach from "./pages/Coach";
import ScenarioQuiz from "./pages/ScenarioQuiz";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/rules"
            element={<Rules />}
          />

          <Route
            path="/positions"
            element={<Positions />}
          />

          <Route
            path="/tactics"
            element={<Tactics />}
          />

          <Route
            path="/quiz"
            element={<Quiz />}
          />

          <Route
            path="/game"
            element={<Game />}
          />

          <Route
            path="/analysis"
            element={<Analysis />}
          />

          <Route
            path="/mypage"
            element={<MyPage />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/dictionary"
            element={<Dictionary />}
          />

          <Route
            path="/players"
            element={<Players />}
          />

          <Route
            path="/coach"
            element={<Coach />}
          />

          <Route
            path="/scenario"
            element={<ScenarioQuiz />}
          />

          <Route
            path="/search"
            element={<Search />}
          />

        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}