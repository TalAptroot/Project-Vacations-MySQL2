 
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

CREATE DATABASE IF NOT EXISTS `vacations` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `vacations`;

DROP TABLE IF EXISTS `followers`;
CREATE TABLE `followers` (
  `userId` int(11) NOT NULL,
  `vacationId` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `followers` (`userId`, `vacationId`) VALUES
(1, 1),
(2, 2);

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `userId` int(11) NOT NULL,
  `firstName` varchar(20) NOT NULL,
  `lastName` varchar(20) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(256) NOT NULL,
  `role` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `users` (`userId`, `firstName`, `lastName`, `email`, `password`, `role`) VALUES
(1, 'Yuval', 'Reuveni', 'yuvalreu@gmail.com', 'dd6ff49baeb6802c954201a4216f690810451a9991247ebe7fd62556bc68218071c7e27de059fecde889215a9a5c17f30d8c87f03c339818fbaa61ca18cd756b', 'Admin'),
(2, 'Bart', 'Simpson', 'bart@gmail.com', 'dd6ff49baeb6802c954201a4216f690810451a9991247ebe7fd62556bc68218071c7e27de059fecde889215a9a5c17f30d8c87f03c339818fbaa61ca18cd756b', 'User'),
(3, 'Tal', 'Binoski', 'tal@gmail.com', 'dd6ff49baeb6802c954201a4216f690810451a9991247ebe7fd62556bc68218071c7e27de059fecde889215a9a5c17f30d8c87f03c339818fbaa61ca18cd756b', 'User'),
(4, 'Moshe', 'Ofnik', 'Moishe@gmail.com', 'dd6ff49baeb6802c954201a4216f690810451a9991247ebe7fd62556bc68218071c7e27de059fecde889215a9a5c17f30d8c87f03c339818fbaa61ca18cd756b', 'User');

DROP TABLE IF EXISTS `vacations`;
CREATE TABLE `vacations` (
  `vacationId` int(11) NOT NULL,
  `destination` varchar(50) NOT NULL,
  `description` varchar(1000) NOT NULL,
  `startDate` date NOT NULL,
  `endDate` date NOT NULL,
  `price` decimal(10,0) NOT NULL,
  `imageName` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `vacations` (`vacationId`, `destination`, `description`, `startDate`, `endDate`, `price`, `imageName`) VALUES
(1, 'Berlin', 'Discover Berlin’s fascinating history, street art and vibrant culture.', '2025-07-18', '2025-07-23', 500, 'berlin.jpg'),
(2, 'Poland', 'Charming cities, rich heritage, and scenic countryside adventures.', '2025-08-25', '2025-08-31', 1000, 'poland.jpg'),
(3, 'Tokyo', 'Explore the neon-lit streets, ancient temples, and sushi delights of Japan.', '2025-09-10', '2025-09-20', 4500, 'tokyo.jpg'),
(4, 'Barcelona', 'Enjoy the Mediterranean breeze, Gaudi’s art, and delicious tapas.', '2025-10-01', '2025-10-08', 3200, 'barcelona.jpg'),
(5, 'Thailand', 'Experience exotic beaches, lush jungles, and vibrant street food.', '2025-11-05', '2025-11-20', 2800, 'thailand.jpg'),
(6, 'Rome', 'Wander ancient ruins, sip espresso, and indulge in Roman cuisine.', '2025-09-15', '2025-09-22', 2700, 'rome.jpg'),
(7, 'New York', 'From Broadway to Central Park — the ultimate urban adventure.', '2025-10-10', '2025-10-17', 3800, 'newyork.jpg'),
(8, 'Amsterdam', 'Cycle through canals and flower markets in the heart of Europe.', '2025-08-01', '2025-08-08', 2600, 'amsterdam.jpg'),
(9, 'Lisbon', 'Colorful streets, ocean views, and soulful Fado music await you.', '2025-07-05', '2025-07-12', 2400, 'lisbon.jpg'),
(10, 'London', 'See Big Ben, explore royal history, and enjoy classic British pubs.', '2025-11-01', '2025-11-08', 3300, 'london.jpg'),
(11, 'Bangkok', 'Bustling markets, golden temples, and floating food boats.', '2025-12-10', '2025-12-20', 2900, 'bangkok.jpg'),
(12, 'Reykjavik', 'Icelandic wonders: hot springs, glaciers, and northern lights.', '2026-01-05', '2026-01-12', 4200, 'reykjavik.jpg');


ALTER TABLE `followers`
  ADD PRIMARY KEY (`userId`,`vacationId`),
  ADD KEY `vacationId` (`vacationId`);

ALTER TABLE `users`
  ADD PRIMARY KEY (`userId`);

ALTER TABLE `vacations`
  ADD PRIMARY KEY (`vacationId`);

ALTER TABLE `users`
  MODIFY `userId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

ALTER TABLE `vacations`
  MODIFY `vacationId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

ALTER TABLE `followers`
  ADD CONSTRAINT `followers_ibfk_1` FOREIGN KEY (`vacationId`) REFERENCES `vacations` (`vacationId`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `followers_ibfk_2` FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT;
