import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './screens/Landing';
import SignUp from './screens/auth/SignUp';
import SignIn from './screens/auth/SignIn';
import OnboardingFlow from './screens/onboarding/OnboardingFlow';
import DashboardLayout from './screens/dashboard/DashboardLayout';
import DashboardHome from './screens/dashboard/Home';
import Devotion from './screens/dashboard/Devotion';
import ProgramsIntro from './screens/dashboard/programs/ProgramsIntro';
import ProgramTracks from './screens/dashboard/programs/ProgramTracks';
import ProgramSplits from './screens/dashboard/programs/ProgramSplits';
import ProgramDetail from './screens/dashboard/programs/ProgramDetail';
import LogWorkout from './screens/dashboard/LogWorkout';
import Profile from './screens/dashboard/Profile';
import Nutrition from './screens/dashboard/Nutrition';
import NutritionTarget from './screens/dashboard/NutritionTarget';
import RecipeBook from './screens/dashboard/RecipeBook';
import Recipe from './screens/dashboard/Recipe';
import DailyBread from './screens/dashboard/DailyBread';
import CookRecipe from './screens/dashboard/CookRecipe';
import MealPlan from './screens/dashboard/MealPlan';
import MealPlans from './screens/dashboard/MealPlans';
import Privacy from './screens/Privacy';
import Terms from './screens/Terms';
import Help from './screens/Help';
import ResetPassword from './screens/auth/ResetPassword';
import Join from './screens/Join';
import Welcome from './screens/Welcome';
import Waitlist from './screens/Waitlist';
import { PrayForOthers, PrayerListPage } from './screens/dashboard/Prayer';
import { PrayerPlanPage, PrayerStepPage } from './screens/dashboard/PrayerPlans';
import Glow from './screens/dashboard/glow/Glow';
import GlowList from './screens/dashboard/glow/GlowList';
import GlowItem from './screens/dashboard/glow/GlowItem';
import GlowRoutine from './screens/dashboard/glow/GlowRoutine';
import Mind from './screens/dashboard/mind/Mind';
import MindTool from './screens/dashboard/mind/MindTool';
import MindVerses from './screens/dashboard/mind/MindVerses';
import MindHelp from './screens/dashboard/mind/MindHelp';
import { JournalList, JournalEntry } from './screens/dashboard/mind/Journal';
import { HeartPaths, HeartPath, HeartLesson } from './screens/dashboard/mind/Heart';
import AdminHome from './screens/admin/AdminHome';
import AdminProgramEditor from './screens/admin/AdminProgramEditor';
import AdminRecipeEditor from './screens/admin/AdminRecipeEditor';
import AdminMealPlanEditor from './screens/admin/AdminMealPlanEditor';
import Community from './screens/dashboard/Community';
import Progress from './screens/dashboard/Progress';
import ProgressChart from './screens/dashboard/ProgressChart';
import Habits from './screens/dashboard/Habits';
import Coaches from './screens/dashboard/Coaches';
import Learn from './screens/dashboard/Learn';
import Shop from './screens/dashboard/Shop';
import BodyScan from './screens/dashboard/BodyScan';
import Workout from './screens/dashboard/Workout';
import Exercise from './screens/dashboard/Exercise';
import RequireAuth from './components/RequireAuth';
import SignedInRedirect from './components/SignedInRedirect';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignedInRedirect><Landing /></SignedInRedirect>} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignedInRedirect><SignIn /></SignedInRedirect>} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/help" element={<Help />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/waitlist" element={<Waitlist />} />
        <Route path="/join" element={<RequireAuth><Join /></RequireAuth>} />
        <Route path="/welcome" element={<RequireAuth><Welcome /></RequireAuth>} />
        <Route
          path="/onboarding"
          element={
            <RequireAuth>
              <OnboardingFlow />
            </RequireAuth>
          }
        />
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <DashboardLayout />
            </RequireAuth>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="devotion" element={<Devotion />} />
          <Route path="devotion/pray-for-others" element={<PrayForOthers />} />
          <Route path="devotion/prayer-list" element={<PrayerListPage />} />
          <Route path="devotion/plan/:id" element={<PrayerPlanPage />} />
          <Route path="devotion/plan/:id/:n" element={<PrayerStepPage />} />
          <Route path="program" element={<ProgramsIntro />} />
          <Route path="programs/view/:id" element={<ProgramDetail />} />
          <Route path="programs/level/:level" element={<ProgramTracks />} />
          <Route path="programs/level/:level/:track" element={<ProgramSplits />} />
          <Route path="log" element={<LogWorkout />} />
          <Route path="profile" element={<Profile />} />
          <Route path="nutrition" element={<Nutrition />} />
          <Route path="nutrition/recipes" element={<RecipeBook />} />
          <Route path="nutrition/recipes/:id" element={<Recipe />} />
          <Route path="nutrition/daily-bread" element={<DailyBread />} />
          <Route path="nutrition/tap-cook" element={<Navigate to="/dashboard/nutrition/daily-bread" replace />} />
          <Route path="nutrition/cook/:id" element={<CookRecipe />} />
          <Route path="nutrition/plan" element={<MealPlan />} />
          <Route path="nutrition/target" element={<NutritionTarget />} />
          <Route path="nutrition/meal-plans" element={<MealPlans />} />
          <Route path="nutrition/meal-plans/:id" element={<MealPlan />} />
          <Route path="mind" element={<Mind />} />
          <Route path="mind/tool/:id" element={<MindTool />} />
          <Route path="mind/journal" element={<JournalList />} />
          <Route path="mind/journal/new" element={<JournalEntry />} />
          <Route path="mind/journal/:id" element={<JournalEntry />} />
          <Route path="mind/verses" element={<MindVerses />} />
          <Route path="mind/help" element={<MindHelp />} />
          <Route path="mind/heart" element={<HeartPaths />} />
          <Route path="mind/heart/lesson/:slug" element={<HeartLesson />} />
          <Route path="mind/heart/:path" element={<HeartPath />} />
          <Route path="glow" element={<Glow />} />
          <Route path="glow/routine" element={<GlowRoutine />} />
          <Route path="glow/item/:slug" element={<GlowItem />} />
          <Route path="glow/:category" element={<GlowList />} />
          <Route path="admin" element={<AdminHome />} />
          <Route path="admin/programs/:id" element={<AdminProgramEditor />} />
          <Route path="admin/recipes/:id" element={<AdminRecipeEditor />} />
          <Route path="admin/meal-plans/:id" element={<AdminMealPlanEditor />} />
          <Route path="community" element={<Community />} />
          <Route path="progress" element={<Progress />} />
          <Route path="progress/chart/:id" element={<ProgressChart />} />
          <Route path="habits" element={<Habits />} />
          <Route path="coaches" element={<Coaches />} />
          <Route path="learn" element={<Learn />} />
          <Route path="shop" element={<Shop />} />
          <Route path="body-scan" element={<BodyScan />} />
          <Route path="workout" element={<Workout />} />
          <Route path="workout/:exerciseId" element={<Exercise />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
