import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserModel from "../../../Models/UserModel";
import VacationModel from "../../../Models/VacationModel";
import { authStore } from "../../../Redux/AuthState";
import adminService from "../../../Services/AdminService";
import authService from "../../../Services/AuthService";
import userService from "../../../Services/UserService";
import notify from "../../../Utils/Notify";
import AuthVerify from "../../AuthArea/AuthVerify/AuthVerify";
import "./DataList.css";
import UserDataCard from "../VacationCards/UserDataCard/UserDataCard";
import AdminDataCard from "../VacationCards/AdminDataCard/AdminDataCard";
import Spinner from "../../SharedArea/Spinner/Spinner";
import Pagination from "@mui/material/Pagination";
import { Stack } from "@mui/material";
import LabeledSwitch from "../../LabeledSwitch/LabeledSwitch";
import AdminVerify from "../../AuthArea/AdminVerify/AdminVerify";

function DataList(): JSX.Element {
  const [user, setUser] = useState<UserModel>();
  const [vacationsThatHaveNotStarted, setVacationsThatHaveNotStarted] =
    useState<boolean>(false);
  const [activeVacations, setActiveVacations] = useState<boolean>(false);
  const [favoriteVacations, setFavoriteVacations] = useState<boolean>(false);
  const [UnfilteredVacations, setUnFilteredVacations] = useState<
    VacationModel[]
  >([]);
  const [vacations, setVacations] = useState<VacationModel[]>([]); // Storing the Vacations
  const navigate = useNavigate();

  // If user is not logged in and still tries to enter throw them back to homepage:

  useEffect(() => {
    // Checking if user is logged in
    isUserLoggedIn();
    // Checking if user's token is valid (not expired date wise for example)
    AuthVerify();
  }, []);

  function isUserLoggedIn() {
    if (!authService.isLoggedIn()) {
      navigate("/login");
      notify.error("please log in first");
    }
  }

  // Updating in real time if user has logged in or logged out:
  useEffect(() => {
    setUser(authStore.getState().user);

    authStore.subscribe(() => {
      setUser(authStore.getState().user);
    });
  }, []);

  //get all vacations:
  useEffect(() => {
    try {
      userService
        .userVacations()
        .then((e) => {
          setVacations(e);
          setUnFilteredVacations(e);
        })
        .catch((e) => console.log(e.message));
    } catch (error: any) {
      console.log(error.message);
    }
  }, []);

  // Delete Vacation and update on the user screen:
  async function deleteSelectedVacation(vacationId: number) {
    try {
      await adminService.deleteVacation(vacationId);

      // Refreshing the list:
      const duplicatedVacations = [...vacations];
      const index = duplicatedVacations.findIndex(
        (v) => v.vacationId === vacationId
      );
      duplicatedVacations.splice(index, 0);
      setVacations(duplicatedVacations);
      setUnFilteredVacations(duplicatedVacations);
    } catch (error: any) {
      notify.error(error.message);
    }
  }

  function applyFilters(
    isFavorite: boolean,
    isActive: boolean,
    isFuture: boolean
  ) {
    const currentDate = new Date().toISOString();

    let filtered = [...UnfilteredVacations];

    // פילטר לפי האם התחיל או עתידי
    if (isActive) {
      filtered = filtered.filter(
        (v) => v.startDate < currentDate && v.endDate > currentDate
      );
    } else if (isFuture) {
      filtered = filtered.filter((v) => v.startDate > currentDate);
    }

    // פילטר לפי האם מועדף
    if (isFavorite) {
      filtered = filtered.filter((v) => v.isFollowing);
    }

    setVacations(filtered);
  }
  function showFavorite() {
    setFavoriteVacations(!favoriteVacations);

    const currentDate = new Date().toISOString();

    let filtered = UnfilteredVacations;

    // רק אם בחרנו להציג מועדפים:
    if (!favoriteVacations) {
      filtered = filtered.filter(v => v.isFollowing);

      if (activeVacations) {
        filtered = filtered.filter(v => v.startDate < currentDate && v.endDate > currentDate);
      }

      if (vacationsThatHaveNotStarted) {
        filtered = filtered.filter(v => v.startDate > currentDate);
      }

      setVacations(filtered);
    } else {
      // אם ביטלנו את המועדפים, נחזיר את הסינון לפי שני האחרים
      if (activeVacations) {
        filtered = filtered.filter(v => v.startDate < currentDate && v.endDate > currentDate);
      } else if (vacationsThatHaveNotStarted) {
        filtered = filtered.filter(v => v.startDate > currentDate);
      }

      setVacations(filtered);
    }
  }


  function VacationsThatHaveStarted(e: React.ChangeEvent<HTMLInputElement>) {
    const checked = e.target.checked;
    setActiveVacations(checked);
    setVacationsThatHaveNotStarted(false); // כדי למנוע שילוב בין active ל־not started
    applyFilters(favoriteVacations, checked, false);
  }

  function VacationsThatHaveNotStarted(e: React.ChangeEvent<HTMLInputElement>) {
    const checked = e.target.checked;
    setVacationsThatHaveNotStarted(checked);
    setActiveVacations(false); // כדי למנוע שילוב בין שני סוגי הזמן
    applyFilters(favoriteVacations, false, checked);
  }


  {/* Pagination */ }
  const [currentPage, setCurrentPage] = useState(1);
  const vacationsPerPage: number = 6;
  const numberOfPages: number =
    Math.ceil(vacations.length / vacationsPerPage);
  const lastPageIndex = currentPage * vacationsPerPage;
  const firstPageIndex = lastPageIndex - vacationsPerPage;
  const currentVacations = vacations.slice(firstPageIndex, lastPageIndex);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setCurrentPage(value);
  };

  return (
    <div className="DataList">
      {/* Side Menu */}
      <div className="SideMenu">
        {/* Switches */}
        <div className="switches">
          {/* filter only Favorite vacations */}
          <LabeledSwitch
            label="Show Favorite"
            onChange={showFavorite}
            checked={favoriteVacations}
          />

          <LabeledSwitch
            label="Vacations that are active"
            onChange={VacationsThatHaveStarted}
            checked={activeVacations}
          />

          <LabeledSwitch
            label="Vacations that have not started"
            onChange={VacationsThatHaveNotStarted}
            checked={vacationsThatHaveNotStarted}
          />

        </div>
      </div>
      {/* Spinner רק אם עדיין אין נתונים בכלל מהשרת */}
      {UnfilteredVacations.length === 0 && <Spinner />}

      {/* הודעה אם אין תוצאה בפילטרים */}
      {UnfilteredVacations.length > 0 && vacations.length === 0 && (
        <p className="noResults">No vacations match your filters.</p>
      )}

      {/* if the user is an admin then show admin cards else it will show user */}
      {AdminVerify()
        ? currentVacations.map((v) => (
          <AdminDataCard
            key={v.vacationId}
            vacation={v}
            deleteVacation={deleteSelectedVacation}
          />
        ))
        : currentVacations.map((v) => (
          <UserDataCard key={v.vacationId} vacation={v} />
        ))}

      {/* Pagination area */}
      <Stack className="PaginationStyling">
        <Pagination
          count={numberOfPages}
          onChange={handleChange}
          shape="rounded"
          color="primary"
          size="large"
        />
      </Stack>
    </div>
  );
}

export default DataList;
