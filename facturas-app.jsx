const { useState, useMemo } = React;
const {
  Layout, Menu, Input, Select, InputNumber, Button, Tag, Space, Typography,
  Table, Progress, Divider, Tooltip, Empty, ConfigProvider, App: AntApp,
  Breadcrumb, Flex, Badge, Avatar, Segmented, Drawer, Modal, Upload, Alert, Steps, Result, Spin, DatePicker,
  Card, Dropdown, Checkbox,
} = antd;
const ic = window.icons || {};
const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const LOGO_SRC = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBpZD0iTGF5ZXJfMiIgdmlld0JveD0iMCAwIDMyMi40OSA5MC43OSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJsaW5lYXItZ3JhZGllbnQiIHgxPSI0OC4xNCIgeTE9IjkyLjQyIiB4Mj0iNDguODQiIHkyPSI0Mi4wMyIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgwIDEzNS4zKSBzY2FsZSgxIC0xKSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iLjE5IiBzdG9wLWNvbG9yPSIjNjFjMGZmIj48L3N0b3A+PHN0b3Agb2Zmc2V0PSIuNzciIHN0b3AtY29sb3I9IiMwZjRiOTMiPjwvc3RvcD48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ibGluZWFyLWdyYWRpZW50LTIiIHgxPSI0OC4yNSIgeTE9IjEwMS44MyIgeDI9IjQ4LjIyIiB5Mj0iNzQuNjUiIGdyYWRpZW50VHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAxMzUuMykgc2NhbGUoMSAtMSkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZGYzMDAiPjwvc3RvcD48c3RvcCBvZmZzZXQ9Ii40NiIgc3RvcC1jb2xvcj0iI2VmYzAwYiI+PC9zdG9wPjxzdG9wIG9mZnNldD0iLjY5IiBzdG9wLWNvbG9yPSIjZThhNTExIj48L3N0b3A+PC9saW5lYXJHcmFkaWVudD48c3R5bGU+LmNscy0xe2ZpbGw6dXJsKCNsaW5lYXItZ3JhZGllbnQpO30uY2xzLTJ7ZmlsbDojMGY0YjkzO30uY2xzLTN7ZmlsbDojZThhNTExO30uY2xzLTR7ZmlsbDojMGY0YjkzO30uY2xzLTV7ZmlsbDp1cmwoI2xpbmVhci1ncmFkaWVudC0yKTt9PC9zdHlsZT48L2RlZnM+PGcgaWQ9IkxheWVyXzEtMiI+PHBvbHlnb24gY2xhc3M9ImNscy0yIiBwb2ludHM9IjAgMzIuOSAwIDM2LjM1IDQ4LjQzIDMuNzYgOTYuNTEgMzYuMzUgOTYuNTEgMzIuNTkgNDguNDMgMCAwIDMyLjkiPjwvcG9seWdvbj48cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Im04OC43Miw1My4zOGMtMi4wNCw2LjUtNC44NiwxMC45LTUuOTMsMTIuMDktLjc4Ljg3LS43NS0uNzQtLjc1LS43NCwwLDAsNi40Ny0xMS40OCw2LjgzLTE3Ljk4LjE4LTMuNC0uODYtMS4xLS44Ni0xLjEtMS44LDYuNDItNy43MiwxNy40Mi04LjQ3LDE3LjQyLTEuMDYsMC0uOTgtLjYzLTEuMDItMS4wNC0uMDQtLjQyLDUuNzItNy41Nyw4LjQ3LTE5LjM5LjQ5LTIuMTItLjQ4LTIuNzQtMS4wMi0xLjEtMi4yMyw2Ljc4LTkuMzcsMTcuMDUtMTAuMSwxOC4xLS43MywxLjA0LTEuODgtLjA3LTEuMzQtLjY5czcuMjktOS43LDkuNDEtMTYuOTRjMS40OC01LjA1LTEuMDItMS4yMi0xLjAyLTEuMjItMTIuODksMTguODMtMTUuNzYsMjAtMTYuODEsMjAuODctLjY3LjU1LTEuNTEtLjQ1LTEuMTctLjk3LDQuMDctNi4xOSwzLjAzLTExLjQ2LDMuMDMtMTEuNDYtLjg0LTIuOTItMS44OCwwLTEuODgsMC0uMjgsMS4xOS0uODMsMi40NC0xLjQxLDMuNTQtNC40Nyw5LjExLTE1Ljk2LDIwLjI5LTE2LjM5LDIwLjU0aC0uMDVjLS40Ni0uMjctMTMuMTUtMTIuNjMtMTcuMDMtMjEuOTUtLjMzLS43My0uNjEtMS40Ni0uNzctMi4xNCwwLDAtMS4wNC0yLjkyLTEuODgsMCwwLDAtMS4wNSw1LjI3LDMuMDMsMTEuNDYuMzQuNTEtLjUxLDEuNTEtMS4xNy45Ny0xLjA1LS44Ny0zLjkyLTIuMDQtMTYuODEtMjAuODcsMCwwLTIuNTEtMy44My0xLjAyLDEuMjIsMi4xMiw3LjI0LDguODcsMTYuMzIsOS40MSwxNi45NC41NC42Mi0uNiwxLjczLTEuMzQuNjktLjczLTEuMDQtNy44Ny0xMS4zMi0xMC4xLTE4LjEtLjU0LTEuNjUtMS41MS0xLjAyLTEuMDIsMS4xLDIuNzUsMTEuODIsOC41MSwxOC45Nyw4LjQ3LDE5LjM5LS4wNC40Mi4wNCwxLjA0LTEuMDIsMS4wNC0uNzUsMC02LjY3LTEwLjk5LTguNDctMTcuNDIsMCwwLTEuMDUtMi4zMS0uODYsMS4xLjM1LDYuNSw2LjgzLDE3Ljk4LDYuODMsMTcuOTgsMCwwLC4wMywxLjYyLS43NS43NC0xLjA3LTEuMTktMy44OS01LjU5LTUuOTMtMTIuMDksMCwwLTEuMTgtMi40NS0xLjE0LjcuMDIsMi40NywyLjcsOS43Nyw2LjMsMTYuMjMsMy40OSw2LjI3LDE0LjkyLDEwLjUsMTQuOTIsMTAuNSwwLDAsOC4yOCwzLjgxLDExLjk1LDkuNDguNjYsMS4wMiw2LjI4Ljk4LDguNDUtNC42NiwyLjE3LDUuNjMsNy43OSw1LjY4LDguNDUsNC42NiwzLjY3LTUuNjcsMTEuOTUtOS40OCwxMS45NS05LjQ4LDAsMCwxMS40NC00LjIzLDE0LjkyLTEwLjUsMy41OS02LjQ2LDYuMjctMTMuNzYsNi4zLTE2LjIzLjAzLTMuMTYtMS4xNC0uNy0xLjE0LS43aC0uMDVaIj48L3BhdGg+PHBhdGggY2xhc3M9ImNscy01IiBkPSJtNTguNDYsMjcuNWMtNy4yMywwLTEwLjA4LDYuODUtMTAuMjEsNy4xNi0uMTMtLjMxLTIuOTgtNy4xNi0xMC4yMS03LjE2LTQuMzUsMC04LjAyLDIuOTYtNy45Nyw5LjE5LjAxLDEuMzguNDMsMi45NSwxLjEyLDQuNjIsMy44OCw5LjMyLDE2LjU3LDIxLjY4LDE3LjAzLDIxLjk1aC4wNWMuNDQtLjI1LDExLjkyLTExLjQzLDE2LjM5LTIwLjU0LDEuMDctMi4xOSwxLjc1LTQuMjYsMS43Ni02LjAyLjA1LTYuMjMtMy42Mi05LjE5LTcuOTctOS4xOWgwWiI+PC9wYXRoPjxwYXRoIGNsYXNzPSJjbHMtNCIgZD0ibTEyOC41LDI2LjE5bDUuODMsMjIuMDRoLTQuNjNsLTEuMDItNC42NmgtNS44NmwtMS4wMiw0LjY2aC00LjYzbDUuODMtMjIuMDRoNS41Wm0tLjU5LDEzLjczbC0yLjEzLTkuOTFoLS4wNmwtMi4xMyw5LjkxczQuMzIsMCw0LjMyLDBaIj48L3BhdGg+PHBhdGggY2xhc3M9ImNscy00IiBkPSJtMTUyLjEzLDMwLjEyYy0uMzgtLjczLTEuMDgtMS4wOS0yLjA4LTEuMDktLjU2LDAtMS4wMS4xNS0xLjM3LjQ1cy0uNjQuNzgtLjg1LDEuNDUtLjM1LDEuNTQtLjQzLDIuNjJjLS4wOCwxLjA4LS4xMiwyLjQtLjEyLDMuOTcsMCwxLjY3LjA2LDMuMDEuMTcsNC4wNC4xMSwxLjAzLjI5LDEuODMuNTIsMi4zOS4yNC41Ny41My45NS45LDEuMTQuMzYuMi43OC4yOSwxLjI1LjI5LjM5LDAsLjc2LS4wNywxLjEtLjJzLjYzLS40Ljg4LS44Yy4yNS0uNC40NC0uOTcuNTktMS43LjE0LS43My4yMi0xLjY5LjIyLTIuODhoNC40NGMwLDEuMTktLjA5LDIuMzMtLjI4LDMuMzktLjE5LDEuMDctLjUzLDIuMDEtMS4wMywyLjgxLS41LjgtMS4yMSwxLjQzLTIuMTMsMS44OHMtMi4xLjY4LTMuNTYuNjhjLTEuNjcsMC0yLjk5LS4yNy0zLjk4LS44LS45OS0uNTQtMS43NC0xLjMxLTIuMjctMi4zMS0uNTItMS4wMS0uODYtMi4yMS0xLjAyLTMuNjEtLjE1LTEuNC0uMjMtMi45NC0uMjMtNC42M3MuMDgtMy4yLjIzLTQuNjEuNDktMi42MiwxLjAyLTMuNjNjLjUyLTEuMDEsMS4yOC0xLjc5LDIuMjctMi4zNnMyLjMxLS44NSwzLjk4LS44NSwyLjgzLjI2LDMuNzUuNzcsMS42LDEuMTcsMi4wNSwxLjk2Ljc0LDEuNjUuODUsMi41NmMuMTEuOTIuMTcsMS43OC4xNywyLjU4aC00LjQ0YzAtMS42LS4xOS0yLjc3LS41Ny0zLjVoLS4wM1oiPjwvcGF0aD48cGF0aCBjbGFzcz0iY2xzLTQiIGQ9Im0xNjkuNjQsMjYuMTlsNS44MywyMi4wNGgtNC42M2wtMS4wMi00LjY2aC01Ljg2bC0xLjAyLDQuNjZoLTQuNjNsNS44My0yMi4wNGg1LjVabS0uNTksMTMuNzNsLTIuMTMtOS45MWgtLjA2bC0yLjEzLDkuOTFoNC4zMloiPjwvcGF0aD48cGF0aCBjbGFzcz0iY2xzLTQiIGQ9Im0xODUuMjIsMjYuMTljMS44NSwwLDMuMjkuNDcsNC4zMiwxLjQsMS4wMy45NCwxLjU0LDIuMzYsMS41NCw0LjI3LDAsMS40OC0uMywyLjY5LS45LDMuNjMtLjYuOTQtMS41MiwxLjU0LTIuNzgsMS44MXYuMDZjMS4xMS4xNywxLjkyLjUyLDIuNDQsMS4wOC41MS41Ni44MywxLjQ1Ljk2LDIuNjkuMDQuNDEuMDcuODYuMDksMS4zNHMuMDQsMS4wMi4wNiwxLjYyYy4wNCwxLjE3LjEsMi4wNy4xOSwyLjY5LjEyLjYyLjM5LDEuMDQuOCwxLjI2di4xOWgtNC44MWMtLjIzLS4zMS0uMzctLjY2LS40My0xLjA2cy0uMS0uODItLjEyLTEuMjVsLS4xMi00LjIzYy0uMDQtLjg2LS4yNi0xLjU0LS42NS0yLjA0LS4zOS0uNDktMS4wNS0uNzQtMS45OC0uNzRoLTIuMzh2OS4zMmgtNC40NHYtMjIuMDRoOC4yMSwwWm0tMS45MSw5LjYzYzEuMDcsMCwxLjg5LS4yNSwyLjQ3LS43NnMuODYtMS4zNS44Ni0yLjU1YzAtMi4wNC0xLjAzLTMuMDYtMy4wOS0zLjA2aC0yLjF2Ni4zNmgxLjg2WiI+PC9wYXRoPjxwYXRoIGNsYXNzPSJjbHMtNCIgZD0ibTE5NC4zOSwyNi4xOWg0LjQ0djIyLjA0aC00LjQ0di0yMi4wNFoiPjwvcGF0aD48cGF0aCBjbGFzcz0iY2xzLTQiIGQ9Im0yMTIuNjMsNDEuMjhoLjA2di0xNS4wOWg0LjA3djIyLjA0aC01LjA2bC01LjQzLTE1LjQzaC0uMDZ2MTUuNDNoLTQuMDd2LTIyLjA0aDUuMTJsNS4zNywxNS4wOVoiPjwvcGF0aD48cGF0aCBjbGFzcz0iY2xzLTQiIGQ9Im0yMjkuNSwzMS40NmMtLjA5LS40My0uMjQtLjgzLS40NS0xLjE5LS4yMS0uMzYtLjQ3LS42Ni0uNzktLjg5LS4zMi0uMjQtLjcxLS4zNS0xLjE2LS4zNS0xLjA3LDAtMS44NC42LTIuMzIsMS43OS0uNDcsMS4xOS0uNzEsMy4xNy0uNzEsNS45MywwLDEuMzIuMDQsMi41MS4xMiwzLjU4LjA4LDEuMDcuMjMsMS45OC40NSwyLjczcy41MiwxLjMzLjkzLDEuNzNjLjQuNC45Mi42LDEuNTYuNi4yNywwLC41Ni0uMDcuODgtLjIyLjMyLS4xNC42Mi0uMzYuODktLjY1LjI4LS4yOS41MS0uNjUuNjktMS4xLjE5LS40NC4yOC0uOTYuMjgtMS41NnYtMi4yNWgtMi45M3YtMy4yN2g3LjE5djExLjg4aC0zLjI3di0yLjA0aC0uMDZjLS41NC44Ni0xLjE4LDEuNDgtMS45MywxLjg0cy0xLjY1LjU0LTIuNy41NGMtMS4zNiwwLTIuNDYtLjI0LTMuMzItLjcxLS44NS0uNDctMS41Mi0xLjItMi4wMS0yLjE5cy0uODEtMi4yMS0uOTctMy42NmMtLjE3LTEuNDUtLjI1LTMuMTMtLjI1LTUuMDVzLjEyLTMuNDguMzUtNC44OGMuMjQtMS40LjY0LTIuNTcsMS4yMi0zLjUuNTgtLjk0LDEuMzQtMS42NCwyLjI4LTIuMTEuOTUtLjQ3LDIuMTMtLjcxLDMuNTUtLjcxLDIuNDMsMCw0LjE4LjYsNS4yNSwxLjgsMS4wNywxLjIsMS42LDIuOTMsMS42LDUuMTdoLTQuMjZjMC0uNDEtLjA1LS44My0uMTQtMS4yN2guMDNaIj48L3BhdGg+PHBhdGggY2xhc3M9ImNscy00IiBkPSJtMjU2LjE3LDI5LjgzaC00LjgxdjE4LjM5aC00LjQ0di0xOC4zOWgtNC44MXYtMy42NGgxNC4wN3YzLjY0aC0uMDFaIj48L3BhdGg+PHBhdGggY2xhc3M9ImNscy00IiBkPSJtMjU3Ljg2LDMyLjU5Yy4xNS0xLjQxLjQ5LTIuNjIsMS4wMi0zLjYzLjUyLTEuMDEsMS4yOC0xLjc5LDIuMjctMi4zNnMyLjMxLS44NSwzLjk4LS44NSwyLjk5LjI4LDMuOTguODUsMS43NCwxLjM1LDIuMjcsMi4zNmMuNTIsMS4wMS44NiwyLjIyLDEuMDIsMy42My4xNiwxLjQxLjIzLDIuOTUuMjMsNC42MXMtLjA4LDMuMjMtLjIzLDQuNjNjLS4xNSwxLjQtLjQ5LDIuNi0xLjAyLDMuNjFzLTEuMjgsMS43OC0yLjI3LDIuMzEtMi4zMS44LTMuOTguOC0yLjk5LS4yNy0zLjk4LS44Yy0uOTktLjU0LTEuNzQtMS4zMS0yLjI3LTIuMzFzLS44Ni0yLjIxLTEuMDItMy42MWMtLjE1LTEuNC0uMjMtMi45NC0uMjMtNC42M3MuMDgtMy4yLjIzLTQuNjFabTQuMzIsOC4zOWMuMDcsMS4wNC4yMiwxLjg4LjQzLDIuNTMuMjIuNjUuNTIsMS4xMi45MywxLjQyLjQuMy45My40NSwxLjU5LjQ1czEuMTktLjE1LDEuNTktLjQ1LjcxLS43Ny45My0xLjQyYy4yMi0uNjUuMzYtMS40OS40My0yLjUzLjA3LTEuMDQuMTEtMi4zLjExLTMuNzhzLS4wNC0yLjc0LS4xMS0zLjc2Yy0uMDctMS4wMy0uMjItMS44Ny0uNDMtMi41My0uMjItLjY2LS41Mi0xLjE0LS45My0xLjQzcy0uOTMtLjQ1LTEuNTktLjQ1LTEuMTkuMTUtMS41OS40NS0uNzEuNzgtLjkzLDEuNDNjLS4yMi42Ni0uMzYsMS41LS40MywyLjUzcy0uMTEsMi4yOC0uMTEsMy43Ni4wNCwyLjc0LjExLDMuNzhaIj48L3BhdGg+PHBhdGggY2xhc3M9ImNscy00IiBkPSJtMjc5LjQxLDQxLjU2YzAsLjU2LjA0LDEuMDYuMTEsMS41M3MuMjEuODYuNCwxLjJjLjIuMzQuNDYuNjEuOC44LjM0LjIuNzcuMjksMS4yOC4yOXMuOTctLjEsMS4zLS4yOWMuMzMtLjIuNTktLjQ2Ljc5LS44cy4zMy0uNzQuNC0xLjIuMTEtLjk3LjExLTEuNTN2LTE1LjM3aDQuNDR2MTUuMzdjMCwxLjQtLjIsMi41Ni0uNTksMy40Ny0uMzkuOTItLjkyLDEuNjQtMS41NywyLjE4LS42Ni41NC0xLjQxLjktMi4yNSwxLjA4LS44NC4xOS0xLjcyLjI4LTIuNjIuMjhzLTEuNzgtLjA4LTIuNjItLjI1LTEuNTktLjUtMi4yNS0xLTEuMTgtMS4yMi0xLjU3LTIuMTUtLjU5LTIuMTMtLjU5LTMuNjF2LTE1LjM3aDQuNDR2MTUuMzdoMFoiPjwvcGF0aD48cGF0aCBjbGFzcz0iY2xzLTQiIGQ9Im0zMDAuNjksMzAuMTJjLS4zOC0uNzMtMS4wOC0xLjA5LTIuMDgtMS4wOS0uNTYsMC0xLjAxLjE1LTEuMzcuNDUtLjM2LjMtLjY0Ljc4LS44NSwxLjQ1cy0uMzUsMS41NC0uNDMsMi42Mi0uMTIsMi40LS4xMiwzLjk3YzAsMS42Ny4wNiwzLjAxLjE3LDQuMDQuMTEsMS4wMy4yOSwxLjgzLjUyLDIuMzkuMjQuNTcuNTMuOTUuODksMS4xNC4zNi4yLjc4LjI5LDEuMjUuMjkuMzksMCwuNzYtLjA3LDEuMS0uMnMuNjMtLjQuODgtLjhjLjI1LS40LjQ0LS45Ny41OS0xLjcuMTQtLjczLjIyLTEuNjkuMjItMi44OGg0LjQ0YzAsMS4xOS0uMDksMi4zMy0uMjgsMy4zOS0uMTksMS4wNy0uNTMsMi4wMS0xLjAzLDIuODEtLjUuOC0xLjIxLDEuNDMtMi4xMywxLjg4cy0yLjEuNjgtMy41Ni42OGMtMS42NywwLTIuOTktLjI3LTMuOTgtLjgtLjk5LS41NC0xLjc0LTEuMzEtMi4yNy0yLjMxcy0uODYtMi4yMS0xLjAyLTMuNjFjLS4xNS0xLjQtLjIzLTIuOTQtLjIzLTQuNjNzLjA4LTMuMi4yMy00LjYxLjQ5LTIuNjIsMS4wMi0zLjYzYy41Mi0xLjAxLDEuMjgtMS43OSwyLjI3LTIuMzZzMi4zMS0uODUsMy45OC0uODUsMi44My4yNiwzLjc1Ljc3LDEuNiwxLjE3LDIuMDUsMS45NmMuNDUuNzkuNzQsMS42NS44NSwyLjU2LjExLjkyLjE3LDEuNzguMTcsMi41OGgtNC40NGMwLTEuNi0uMTktMi43Ny0uNTctMy41aC0uMDJaIj48L3BhdGg+PHBhdGggY2xhc3M9ImNscy00IiBkPSJtMzEyLjg3LDI2LjE5djguNDJoNS4xOHYtOC40Mmg0LjQ0djIyLjA0aC00LjQ0di05Ljc4aC01LjE4djkuNzhoLTQuNDR2LTIyLjA0czQuNDQsMCw0LjQ0LDBaIj48L3BhdGg+PHBhdGggY2xhc3M9ImNscy0zIiBkPSJtMTU0LjAyLDU2LjE5djguNDJoNS4xOHYtOC40Mmg0LjQ0djIyLjA0aC00LjQ0di05Ljc4aC01LjE4djkuNzhoLTQuNDR2LTIyLjA0czQuNDQsMCw0LjQ0LDBaIj48L3BhdGg+PHBhdGggY2xhc3M9ImNscy0zIiBkPSJtMTY2LjUxLDYyLjU5Yy4xNS0xLjQxLjQ5LTIuNjIsMS4wMi0zLjYzLjUyLTEuMDEsMS4yOC0xLjc5LDIuMjctMi4zNnMyLjMyLS44NSwzLjk4LS44NSwyLjk5LjI4LDMuOTguODUsMS43NCwxLjM1LDIuMjcsMi4zNmMuNTIsMS4wMS44NiwyLjIyLDEuMDIsMy42M3MuMjMsMi45NS4yMyw0LjYxLS4wOCwzLjIzLS4yMyw0LjYzYy0uMTUsMS40LS40OSwyLjYtMS4wMiwzLjYxcy0xLjI4LDEuNzgtMi4yNywyLjMxLTIuMzEuOC0zLjk4LjgtMi45OS0uMjctMy45OC0uOGMtLjk5LS41NC0xLjc0LTEuMzEtMi4yNy0yLjMxLS41My0xLjAxLS44Ni0yLjIxLTEuMDItMy42MS0uMTUtMS40LS4yMy0yLjk0LS4yMy00LjYzcy4wOC0zLjIuMjMtNC42MVptNC4zMiw4LjM5Yy4wNywxLjA0LjIyLDEuODguNDMsMi41My4yMi42NS41MiwxLjEyLjkzLDEuNDIuNC4zLjkzLjQ1LDEuNTkuNDVzMS4xOS0uMTUsMS41OS0uNDVjLjQtLjMuNzEtLjc3LjkzLTEuNDIuMjItLjY1LjM2LTEuNDkuNDMtMi41My4wNy0xLjA0LjExLTIuMy4xMS0zLjc4cy0uMDQtMi43NC0uMTEtMy43NmMtLjA3LTEuMDMtLjIyLTEuODctLjQzLTIuNTMtLjIyLS42Ni0uNTMtMS4xNC0uOTMtMS40My0uNC0uMy0uOTMtLjQ1LTEuNTktLjQ1cy0xLjE5LjE1LTEuNTkuNDUtLjcxLjc4LS45MywxLjQzYy0uMjIuNjYtLjM2LDEuNS0uNDMsMi41My0uMDcsMS4wMy0uMTEsMi4yOC0uMTEsMy43NnMuMDQsMi43NC4xMSwzLjc4WiI+PC9wYXRoPjxwYXRoIGNsYXNzPSJjbHMtMyIgZD0ibTE5MC42LDU2LjE5bDMuMTUsMTUuNTVoLjA2bDMuMTgtMTUuNTVoNi41N3YyMi4wNGgtNC4wN3YtMTcuNTloLS4wNmwtMy45MiwxNy41OWgtMy40NmwtMy45Mi0xNy41OWgtLjA2djE3LjU5aC00LjA3di0yMi4wNGg2LjZaIj48L3BhdGg+PHBhdGggY2xhc3M9ImNscy0zIiBkPSJtMjE5LjA1LDU5LjgzaC03Ljg3djUuMThoNy40MXYzLjY0aC03LjQxdjUuOTNoOC4xOHYzLjY0aC0xMi42MnYtMjIuMDRoMTIuMzF2My42NGgwWiI+PC9wYXRoPjxwYXRoIGNsYXNzPSJjbHMtMyIgZD0ibTIzNy44Myw2MC4xMmMtLjM4LS43My0xLjA4LTEuMDktMi4wOC0xLjA5LS41NiwwLTEuMDEuMTUtMS4zNy40NXMtLjY0Ljc4LS44NSwxLjQ1Yy0uMjEuNjctLjM1LDEuNTQtLjQzLDIuNjJzLS4xMiwyLjQtLjEyLDMuOTdjMCwxLjY3LjA2LDMuMDEuMTcsNC4wNHMuMjksMS44My41MiwyLjM5Yy4yNC41Ny41My45NS44OSwxLjE0LjM2LjIuNzguMjksMS4yNS4yOS4zOSwwLC43Ni0uMDcsMS4xLS4ycy42My0uNC44OC0uOC40NC0uOTcuNTktMS43Yy4xNC0uNzMuMjItMS42OS4yMi0yLjg4aDQuNDRjMCwxLjE5LS4wOSwyLjMzLS4yOCwzLjM5LS4xOSwxLjA3LS41MywyLjAxLTEuMDMsMi44MS0uNS44LTEuMjEsMS40My0yLjEzLDEuODhzLTIuMS42OC0zLjU2LjY4Yy0xLjY3LDAtMi45OS0uMjctMy45OC0uOC0uOTktLjU0LTEuNzQtMS4zMS0yLjI3LTIuMzFzLS44Ni0yLjIxLTEuMDItMy42MWMtLjE1LTEuNC0uMjMtMi45NC0uMjMtNC42M3MuMDgtMy4yLjIzLTQuNjEuNDktMi42MiwxLjAyLTMuNjNjLjUyLTEuMDEsMS4yOC0xLjc5LDIuMjctMi4zNnMyLjMxLS44NSwzLjk4LS44NSwyLjgzLjI2LDMuNzUuNzdjLjkyLjUxLDEuNiwxLjE3LDIuMDUsMS45NnMuNzQsMS42NS44NSwyLjU2Yy4xMS45Mi4xNywxLjc4LjE3LDIuNThoLTQuNDRjMC0xLjYtLjE5LTIuNzctLjU3LTMuNWgtLjAyWiI+PC9wYXRoPjxwYXRoIGNsYXNzPSJjbHMtMyIgZD0ibTI1NS4zNCw1Ni4xOWw1LjgzLDIyLjA0aC00LjYzbC0xLjAyLTQuNjZoLTUuODZsLTEuMDIsNC42NmgtNC42M2w1LjgzLTIyLjA0aDUuNVptLS41OSwxMy43M2wtMi4xMy05LjkxaC0uMDZsLTIuMTMsOS45MWg0LjMyWiI+PC9wYXRoPjxwYXRoIGNsYXNzPSJjbHMtMyIgZD0ibTI3MC45Myw1Ni4xOWMxLjg1LDAsMy4yOS40Nyw0LjMyLDEuNCwxLjAzLjk0LDEuNTQsMi4zNiwxLjU0LDQuMjcsMCwxLjQ4LS4zLDIuNjktLjksMy42My0uNi45NC0xLjUyLDEuNTQtMi43OCwxLjgxdi4wNmMxLjExLjE3LDEuOTIuNTIsMi40NCwxLjA4LjUxLjU2LjgzLDEuNDUuOTYsMi42OS4wNC40MS4wNy44Ni4wOSwxLjM0cy4wNCwxLjAyLjA2LDEuNjJjLjA0LDEuMTcuMSwyLjA3LjE5LDIuNjkuMTIuNjIuMzksMS4wNC44LDEuMjZ2LjE5aC00LjgxYy0uMjMtLjMxLS4zNy0uNjYtLjQzLTEuMDZzLS4xLS44Mi0uMTItMS4yNWwtLjEyLTQuMjNjLS4wNC0uODYtLjI2LTEuNTQtLjY1LTIuMDQtLjM5LS40OS0xLjA1LS43NC0xLjk4LS43NGgtMi4zOHY5LjMyaC00LjQ0di0yMi4wNHM4LjIxLDAsOC4yMSwwWm0tMS45MSw5LjYzYzEuMDcsMCwxLjg5LS4yNSwyLjQ3LS43NnMuODYtMS4zNS44Ni0yLjU1YzAtMi4wNC0xLjAzLTMuMDYtMy4wOS0zLjA2aC0yLjF2Ni4zNmgxLjg2WiI+PC9wYXRoPjxwYXRoIGNsYXNzPSJjbHMtMyIgZD0ibTI5Mi4xOSw1OS44M2gtNy44N3Y1LjE4aDcuNDF2My42NGgtNy40MXY1LjkzaDguMTh2My42NGgtMTIuNjJ2LTIyLjA0aDEyLjMxdjMuNjRoMFoiPjwvcGF0aD48L2c+PC9zdmc+";

/* ---------- helpers ---------- */
const I = (name, props) => (ic[name] ? React.createElement(ic[name], props) : null);
const r2 = (n) => Math.round(n * 100) / 100;
const usd = (n) =>
  n == null ? "—" : n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const usd0 = (n) =>
  n == null ? "—" : n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

/* ---------- patients ---------- */
const NAMES = [
  ["ABBOTT", "Mary", "SDP003529"], ["ADAMS", "George", "SDP003225303"], ["ALEU", "Alicia", "SDP005663"],
  ["ALVARADO", "José", "SDP002042738"], ["ACOSTA", "Rebeca", "SDP10027356"], ["ALI", "Sofia", "SDP004910"],
  ["ARANA", "Maria", "SDP005486"], ["ARMENTA", "Francisco", "SDP10058246"], ["AYALA", "Angela", "SDP006126"],
  ["BANKS", "Robert", "SDP10059839"], ["BARRERA", "Benjamin", "SDP000960"], ["BATISTE", "Shirley", "SDP001482"],
  ["BOGART", "Brian", "SDP10032779"], ["BREWER", "Graciela", "SDP10044955"], ["BUCHANAN", "Karen", "SDP10077866"],
  ["CAMACHO", "Maria", "SDP003290"], ["CANO", "Silvia", "SDP001551948"], ["CARO", "Natalia", "SDP003160834"],
  ["CASTILLO", "Carolina", "SDP004736"], ["DELGADO", "Oscar", "SDP004120"], ["ESPINOZA", "Laura", "SDP005044"],
  ["FLORES", "Ramon", "SDP005811"], ["GARCIA", "Elena", "SDP006233"], ["HOFFMAN", "Dale", "SDP002729"],
];

const BILLED_CYCLE = [777, 407, 185, 296, 518, 333, 444, 222, 611, 148, 592, 259];
const PAY_DATES = ["05/18/2026", "05/19/2026", "05/21/2026", "05/22/2026", "05/26/2026", "05/28/2026"];
const OLD_DATES = ["04/30/2026", "05/02/2026", "05/06/2026", "05/12/2026"];
const INSURERS = ["San Diego Pace", "San Diego Pace", "San Diego Pace", "San Diego Pace", "San Diego Pace"];
const CHECKS = ["CHK 3540", "EFT 88213", "CHK 3612", "EFT 90455", "CHK 3701", "EFT 91820"];
const REASONS = { paciente: "Same patient", sdp: "Same SDP", fechas: "Date range match", monto: "Compatible amount" };

/* ---------- claim + line generation ---------- */
let CLAIM = 458900;
function splitAmt(total, parts) {
  const base = Math.floor((total / parts) * 100) / 100;
  const arr = [];
  for (let i = 0; i < parts - 1; i++) arr.push(base);
  arr.push(r2(total - base * (parts - 1)));
  return arr;
}
function mkClaim(amount, di, suggested, reasons) {
  return {
    id: String(++CLAIM),
    date: (suggested ? PAY_DATES : PAY_DATES)[di % PAY_DATES.length],
    amount: r2(amount),
    suggested: !!suggested,
    check: CHECKS[di % CHECKS.length],
    insurer: INSURERS[di % INSURERS.length],
    reasons: reasons || (suggested ? ["paciente", "sdp", "fechas", "monto"] : ["paciente", "sdp"]),
  };
}
// a non-suggested claim of the same patient — found only via manual search
function mkOther(amount, di) {
  const c = mkClaim(amount, di, false, ["paciente", "sdp"]);
  c.date = OLD_DATES[di % OLD_DATES.length];
  return c;
}

/* returns { pool:[claims], applied:[{claimId,amount}], adj:number } for a scenario */
function buildLineClaims(billed, scenario, seed) {
  const pool = [];
  const applied = [];
  let adj = 0;
  if (scenario === "pagada") {
    const parts = billed > 480 ? 3 : 2;
    splitAmt(billed, parts).forEach((a, i) => {
      const c = mkClaim(a, seed + i, true);
      pool.push(c);
      applied.push({ claimId: c.id, amount: c.amount });
    });
  } else if (scenario === "ajustada") {
    const c = mkClaim(r2(billed * 0.84), seed, true);
    pool.push(c);
    applied.push({ claimId: c.id, amount: c.amount });
    adj = r2(billed - c.amount);
  } else if (scenario === "parcial") {
    const c1 = mkClaim(r2(billed * 0.55), seed, true);
    const c2 = mkClaim(r2(billed * 0.32), seed + 2, true); // extra suggested, not yet applied
    pool.push(c1, c2);
    applied.push({ claimId: c1.id, amount: c1.amount });
  } else if (scenario === "sugerida") {
    // pending, but payer sent matching claims (help available)
    const parts = billed > 480 ? 3 : 2;
    splitAmt(billed, parts).forEach((a, i) => pool.push(mkClaim(a, seed + i, true)));
  } else if (scenario === "vacia") {
    // pending, no payment received yet
  }
  // extra unmatched claims of the same patient, discoverable only by manual search
  const EXTRA_FACTORS = [0.42, 0.31, 0.24, 0.19, 0.15, 0.11, 0.08];
  EXTRA_FACTORS.forEach((f, i) => {
    pool.push(mkOther(r2(billed * f + 10 + i * 4), seed + 4 + i));
  });
  return { pool, applied, adj };
}

let LINE = 0;
function buildInvoice(qb, week, dos, scenarios, opts) {
  opts = opts || {};
  const lines = scenarios.map((sc, i) => {
    const n = NAMES[(LINE + i) % NAMES.length];
    const billed = BILLED_CYCLE[i % BILLED_CYCLE.length];
    const { pool, applied, adj } = buildLineClaims(billed, sc, i * 3);
    return {
      key: "L" + (++LINE),
      last: n[0], first: n[1], name: n[0] + ", " + n[1], sdp: n[2],
      billed, pool, _applied: applied, _adj: adj, scenario: sc,
    };
  });
  LINE += 4;
  return {
    id: qb, qb, week, dos,
    source: "Office Ally",
    finalized: !!opts.finalized,
    imported: opts.imported || dos,
    lines,
  };
}

const INVOICES = [
  buildInvoice("QB2440", "Jun, 15 – 21", "07/01/2026",
    ["parcial", "sugerida", "vacia", "parcial", "vacia", "sugerida", "vacia", "parcial", "vacia", "vacia"],
    { imported: "07/01/2026" }),
  buildInvoice("QB2439", "Jun, 08 – 14", "06/26/2026",
    ["vacia", "ajustada", "vacia", "vacia", "ajustada", "vacia", "parcial", "vacia", "vacia"],
    { imported: "06/26/2026" }),
  buildInvoice("QB2438", "Jun, 01 – 07", "06/19/2026",
    ["parcial", "vacia", "vacia", "sugerida", "parcial", "vacia", "vacia", "sugerida", "vacia", "vacia"],
    { imported: "06/19/2026" }),
  buildInvoice("QB2437", "May, 25 – 31", "06/12/2026",
    ["vacia", "sugerida", "vacia", "vacia", "sugerida", "vacia", "vacia", "sugerida", "vacia", "vacia",
     "sugerida", "vacia", "vacia", "vacia", "sugerida", "vacia"],
    { imported: "06/12/2026" }),
  buildInvoice("QB2436", "May, 18 – 24", "06/05/2026",
    ["vacia", "vacia", "vacia", "vacia", "vacia", "vacia", "vacia", "vacia", "vacia", "vacia",
     "vacia", "vacia", "vacia", "vacia", "vacia", "vacia", "vacia", "vacia"],
    { imported: "06/05/2026" }),
  buildInvoice("QB2435", "May, 11 – 17", "05/29/2026",
    ["sugerida", "vacia", "sugerida", "vacia", "vacia", "sugerida", "vacia",
     "vacia", "sugerida", "vacia", "parcial", "vacia", "sugerida", "vacia",
     "vacia", "sugerida", "vacia", "parcial", "vacia", "vacia", "sugerida",
     "vacia", "sugerida", "vacia", "vacia", "parcial", "vacia"],
    { imported: "05/29/2026" }),
  buildInvoice("QB2434", "May, 04 – 10", "05/22/2026",
    ["pagada", "sugerida", "parcial", "ajustada", "pagada", "vacia", "sugerida",
     "pagada", "parcial", "ajustada", "sugerida", "pagada", "vacia", "parcial",
     "pagada", "sugerida", "ajustada", "pagada"],
    { imported: "05/22/2026" }),
  buildInvoice("QB2433", "Apr, 27 – May, 03", "05/15/2026",
    ["pagada", "pagada", "ajustada", "pagada", "pagada", "ajustada", "pagada", "pagada", "pagada", "pagada"],
    { finalized: true }),
  buildInvoice("QB2432", "Apr, 20 – 26", "05/08/2026",
    ["pagada", "pagada", "pagada", "ajustada", "pagada", "pagada", "pagada", "pagada"],
    { finalized: true }),
];

/* ---------- generate 25 older, fully-settled invoices for pagination ---------- */
function fmt2(n) { return String(n).padStart(2, "0"); }
function fmtDate(dt) { return fmt2(dt.getMonth() + 1) + "/" + fmt2(dt.getDate()) + "/" + dt.getFullYear(); }
const MONTHS_ABBR = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function fmtWeek(s, e) {
  const sm = MONTHS_ABBR[s.getMonth()], em = MONTHS_ABBR[e.getMonth()];
  return sm === em
    ? sm + ", " + fmt2(s.getDate()) + " – " + fmt2(e.getDate())
    : sm + ", " + fmt2(s.getDate()) + " – " + em + ", " + fmt2(e.getDate());
}
const EXTRA_SCENARIO_SETS = [
  ["pagada", "pagada", "pagada", "pagada", "pagada", "pagada", "pagada", "pagada"],
  ["pagada", "pagada", "ajustada", "pagada", "pagada", "pagada", "pagada", "pagada", "pagada"],
  ["pagada", "pagada", "pagada", "pagada", "ajustada", "pagada", "pagada"],
  ["pagada", "pagada", "pagada", "pagada", "pagada", "pagada", "pagada", "pagada", "pagada", "pagada"],
];
let wkStart = new Date(2026, 3, 20), wkEnd = new Date(2026, 3, 26), dosD = new Date(2026, 4, 8);
for (let i = 0; i < 25; i++) {
  wkStart.setDate(wkStart.getDate() - 7);
  wkEnd.setDate(wkEnd.getDate() - 7);
  dosD.setDate(dosD.getDate() - 7);
  INVOICES.push(buildInvoice(
    "QB" + (2431 - i), fmtWeek(wkStart, wkEnd), fmtDate(dosD),
    EXTRA_SCENARIO_SETS[i % EXTRA_SCENARIO_SETS.length],
    { finalized: true, imported: fmtDate(dosD) }
  ));
}
const INV_BY_ID = Object.fromEntries(INVOICES.map((v) => [v.id, v]));

/* ---------- create a new invoice from an imported file ---------- */
function nextQbNumber() {
  const nums = INVOICES.map((v) => parseInt(String(v.qb).replace(/\D/g, ""), 10)).filter((n) => !isNaN(n));
  return Math.max(...nums) + 1;
}
function createImportedInvoice(lineCount) {
  const newest = INVOICES[0];
  const dos = new Date(newest.dos);
  dos.setDate(dos.getDate() + 7);
  const weekEnd = new Date(dos); weekEnd.setDate(weekEnd.getDate() - 12);
  const weekStart = new Date(weekEnd); weekStart.setDate(weekStart.getDate() - 6);
  const qb = "QB" + nextQbNumber();
  const scenarios = Array.from({ length: lineCount }, () => "vacia");
  const inv = buildInvoice(qb, fmtWeek(weekStart, weekEnd), fmtDate(dos), scenarios, { imported: fmtDate(dos) });
  INVOICES.unshift(inv);
  INV_BY_ID[inv.id] = inv;
  return inv;
}

/* ---------- seed dynamic reconciliation state ---------- */
function seedDb() {
  const db = {};
  INVOICES.forEach((inv) => {
    const applied = {}, adj = {};
    inv.lines.forEach((l) => {
      applied[l.key] = l._applied.map((a) => ({ ...a }));
      adj[l.key] = l._adj || 0;
    });
    db[inv.id] = { applied, adj, finalized: inv.finalized };
  });
  return db;
}

/* ---------- derived line values ---------- */
function claimById(line, id) { return line.pool.find((c) => c.id === id); }
function computeLine(inv, line, dbInv) {
  const appliedArr = (dbInv.applied[line.key] || []);
  const appliedTotal = r2(appliedArr.reduce((s, a) => s + a.amount, 0));
  const adjustment = r2(dbInv.adj[line.key] || 0);
  const balance = r2(line.billed - appliedTotal - adjustment);
  let status;
  if (appliedTotal <= 0.004 && adjustment <= 0.004) status = "pendiente";
  else if (balance <= 0.004 && adjustment > 0.004) status = "ajustada";
  else if (balance <= 0.004) status = "pagada";
  else status = "parcial";
  let last = null;
  appliedArr.forEach((a) => {
    const c = claimById(line, a.claimId);
    if (c) { if (!last || new Date(c.date) > new Date(last)) last = c.date; }
  });
  return { appliedArr, appliedTotal, adjustment, balance, status, count: appliedArr.length, last };
}
function availableClaims(line, dbInv) {
  const used = new Set((dbInv.applied[line.key] || []).map((a) => a.claimId));
  return line.pool.filter((c) => !used.has(c.id));
}
function invoiceRollup(inv, dbInv) {
  let billed = 0, applied = 0, balance = 0, reconciled = 0;
  inv.lines.forEach((l) => {
    const c = computeLine(inv, l, dbInv);
    billed += l.billed; applied += c.appliedTotal; balance += c.balance;
    if (c.balance <= 0.004 && (c.appliedTotal > 0 || c.adjustment > 0)) reconciled++;
  });
  return {
    billed: r2(billed), applied: r2(applied), balance: r2(balance),
    reconciled, total: inv.lines.length,
    finalizable: reconciled === inv.lines.length,
  };
}

/* ---------- dashboard aggregates ---------- */
function computeDashboard(db) {
  let activas = 0, conciliadas = 0, conSaldo = 0, totalPendiente = 0;
  let pagosCount = 0, pagosMonto = 0, claimsPorRevisar = 0, lastImport = null;
  const workRows = [];
  INVOICES.forEach((inv) => {
    const dbInv = db[inv.id];
    const roll = invoiceRollup(inv, dbInv);
    const sk = invStatusKey(dbInv, roll);
    if (dbInv.finalized) conciliadas++; else activas++;
    if (roll.balance > 0.004) { conSaldo++; totalPendiente += roll.balance; }
    let lastActivity = null;
    inv.lines.forEach((l) => {
      const comp = computeLine(inv, l, dbInv);
      if (comp.last && (!lastActivity || new Date(comp.last) > new Date(lastActivity))) lastActivity = comp.last;
      availableClaims(l, dbInv).forEach((c) => {
        pagosCount++; pagosMonto += c.amount;
        if (c.suggested) claimsPorRevisar++;
      });
    });
    if (!lastImport || new Date(inv.imported) > new Date(lastImport)) lastImport = inv.imported;
    if (sk !== "pagada") {
      workRows.push({ inv, dbInv, roll, sk, pct: roll.total ? Math.round((roll.reconciled / roll.total) * 100) : 0, lastActivity });
    }
  });
  workRows.sort((a, b) => b.roll.balance - a.roll.balance);
  return {
    activas, conciliadas, conSaldo, totalPendiente: r2(totalPendiente),
    pagosCount, pagosMonto: r2(pagosMonto), claimsPorRevisar, lastImport, workRows,
  };
}

/* ---------- flat global patient/line ledger (every line across every invoice) ---------- */
function computeAllPatientLines(db) {
  const rows = [];
  INVOICES.forEach((inv) => {
    const dbInv = db[inv.id];
    inv.lines.forEach((line) => {
      const comp = computeLine(inv, line, dbInv);
      rows.push({
        key: inv.id + "-" + line.key,
        name: line.name, sdp: line.sdp, billed: line.billed,
        appliedTotal: comp.appliedTotal, balance: comp.balance, status: comp.status,
        last: comp.last, count: comp.count,
        invId: inv.id, invQb: inv.qb, invDate: inv.imported, lineKey: line.key,
      });
    });
  });
  return rows;
}

/* ---------- flat global payments ledger (every claim across every line) ---------- */
function computeAllPayments(db) {
  const rows = [];
  INVOICES.forEach((inv) => {
    const dbInv = db[inv.id];
    inv.lines.forEach((line) => {
      const appliedArr = dbInv.applied[line.key] || [];
      const appliedMap = Object.fromEntries(appliedArr.map((a) => [a.claimId, a.amount]));
      line.pool.forEach((c) => {
        const isApplied = appliedMap[c.id] != null;
        rows.push({
          key: inv.id + "-" + line.key + "-" + c.id,
          id: c.id, date: c.date, check: c.check, insurer: c.insurer, amount: c.amount,
          patient: line.name, sdp: line.sdp, invId: inv.id, invQb: inv.qb,
          applied: isApplied, appliedAmount: appliedMap[c.id] || 0,
        });
      });
    });
  });
  return rows;
}

// import history preview — tied to real invoice dates/counts where possible
const IMPORT_HISTORY = [
  { fecha: "05/29/2026", tipo: "Invoice", archivo: "QB2435_billing.csv", registros: INV_BY_ID["QB2435"].lines.length, errores: 0, usuario: "Sistema", estado: "ok" },
  { fecha: "05/28/2026", tipo: "Pagos", archivo: "remesas_medi-cal_0528.835", registros: 16, errores: 0, usuario: "A. Martínez", estado: "ok" },
  { fecha: "05/22/2026", tipo: "Invoice", archivo: "QB2434_billing.csv", registros: INV_BY_ID["QB2434"].lines.length, errores: 0, usuario: "Sistema", estado: "ok" },
  { fecha: "05/21/2026", tipo: "Pagos", archivo: "remesas_anthem_0521.835", registros: 11, errores: 2, usuario: "A. Martínez", estado: "error" },
  { fecha: "05/15/2026", tipo: "Invoice", archivo: "QB2433_billing.csv", registros: INV_BY_ID["QB2433"].lines.length, errores: 0, usuario: "Sistema", estado: "ok" },
  { fecha: "05/12/2026", tipo: "Pagos", archivo: "remesas_healthnet_0512.835", registros: 14, errores: 0, usuario: "A. Martínez", estado: "ok" },
];

const ACTIVITY_FEED = [
  { icon: "DollarOutlined", tone: "#16a34a", bg: "#f0fdf4", text: "Pago aplicado a una línea de QB2435", time: "Hace 8 min" },
  { icon: "CloudUploadOutlined", tone: "#2563eb", bg: "#eff4ff", text: "Importación completada — QB2435_billing.csv (" + INV_BY_ID["QB2435"].lines.length + " registros)", time: "Hace 40 min" },
  { icon: "ExclamationCircleOutlined", tone: "#d97706", bg: "#fffbeb", text: "Importación con errores — remesas_anthem_0521.835 (2 registros)", time: "Ayer" },
  { icon: "EditOutlined", tone: "#64748b", bg: "#f1f5f9", text: "Conciliación modificada en QB2434", time: "Ayer" },
  { icon: "CheckCircleOutlined", tone: "#16a34a", bg: "#f0fdf4", text: "Factura QB2433 conciliada", time: "Hace 2 días" },
  { icon: "CloudUploadOutlined", tone: "#2563eb", bg: "#eff4ff", text: "Importación completada — remesas_healthnet_0512.835", time: "Hace 3 días" },
];

/* ---------- activity log ---------- */
const ACTIVITY_USERS = ["John Smith", "Maria Garcia", "Carlos Rodriguez", "Ana Martinez", "Luis Hernandez"];
const ACTIVITY_TYPES = {
  aplicado: { label: "Payment applied", color: "green" },
  removido: { label: "Payment removed", color: "red" },
  ajuste: { label: "Adjustment", color: "cyan" },
  finalizada: { label: "Invoice finalized", color: "blue" },
  importacion: { label: "File imported", color: "purple" },
  usuario: { label: "User management", color: "gold" },
};
function buildActivityLog() {
  const db = seedDb();
  const rows = [];
  let seq = 0;
  const push = (user, type, date, time, description) => rows.push({ id: "ACT" + (++seq), user, type, date, time, description });

  const applications = [];
  INVOICES.forEach((inv) => {
    inv.lines.forEach((line) => {
      (db[inv.id].applied[line.key] || []).forEach((a) => {
        const claim = line.pool.find((c) => c.id === a.claimId);
        if (claim) applications.push({ inv, line, claim, amount: a.amount });
      });
    });
  });

  applications.slice(0, 24).forEach((p, i) => {
    const user = ACTIVITY_USERS[i % ACTIVITY_USERS.length];
    push(user, "aplicado", p.claim.date, fmt2(8 + (i % 9)) + ":" + ["05", "12", "27", "38", "44", "51"][i % 6],
      user + " asignó el pago " + p.claim.id + " (" + usd(p.amount) + ") al claim de " + p.line.name + " en la factura " + p.inv.qb + ".");
  });

  applications.slice(24, 30).forEach((p, i) => {
    const user = ACTIVITY_USERS[(i + 2) % ACTIVITY_USERS.length];
    push(user, "removido", OLD_DATES[i % OLD_DATES.length], fmt2(13 + i) + ":15",
      user + " retiró el pago " + p.claim.id + " del claim de " + p.line.name + " en la factura " + p.inv.qb + ".");
  });

  INVOICES.filter((inv) => Object.values(db[inv.id].adj).some((v) => v > 0)).slice(0, 6).forEach((inv, i) => {
    const line = inv.lines.find((l) => (db[inv.id].adj[l.key] || 0) > 0);
    if (!line) return;
    const user = ACTIVITY_USERS[i % ACTIVITY_USERS.length];
    push(user, "ajuste", inv.imported, fmt2(9 + i) + ":10",
      user + " registró un ajuste de " + usd(db[inv.id].adj[line.key]) + " en el claim de " + line.name + " en la factura " + inv.qb + ".");
  });

  INVOICES.filter((inv) => inv.finalized).slice(0, 8).forEach((inv, i) => {
    const user = ACTIVITY_USERS[(i + 1) % ACTIVITY_USERS.length];
    push(user, "finalizada", inv.imported, fmt2(16 + (i % 3)) + ":40",
      user + " finalizó la conciliación de la factura " + inv.qb + ".");
  });

  IMPORT_HISTORY.forEach((h, i) => {
    push(h.usuario === "Sistema" ? "Sistema" : h.usuario, "importacion", h.fecha, fmt2(7 + i) + ":30",
      (h.usuario === "Sistema" ? "Sistema" : h.usuario) + " importó el archivo " + h.archivo + " (" + h.registros + " registros" + (h.errores > 0 ? ", " + h.errores + " errores" : "") + ").");
  });

  push("John Smith", "usuario", "07/01/2026", "11:20", "John Smith creó el usuario Ana Martinez con rol Editor.");
  push("Luis Hernandez", "usuario", "06/20/2026", "09:05", "Luis Hernandez desactivó el usuario Ana Martinez.");
  push("John Smith", "usuario", "06/10/2026", "14:40", "John Smith actualizó el rol de Carlos Rodriguez a Editor.");

  return rows.sort((a, b) => dayjs(b.date + " " + b.time, "MM/DD/YYYY HH:mm").valueOf() - dayjs(a.date + " " + a.time, "MM/DD/YYYY HH:mm").valueOf());
}
const ACTIVITY_LOG = buildActivityLog();

/* ---------- visual tokens ---------- */
const STATUS = {
  pagada: { color: "green", label: "Paid" },
  parcial: { color: "gold", label: "Partially paid" },
  ajustada: { color: "cyan", label: "Adjusted" },
  pendiente: { color: "default", label: "Pending" },
};
const INV_STATUS = {
  pagada: { color: "green", label: "Paid" },
  parcial: { color: "gold", label: "Partially paid" },
  pendiente: { color: "default", label: "Pending" },
};
function invStatusKey(dbInv, roll) {
  if (roll.applied <= 0.004) return "pendiente";
  if (roll.finalizable) return "pagada";
  return "parcial";
}

/* ---------- small UI pieces ---------- */
function StatBox({ label, value, color, sub, strong }) {
  return (
    <div style={{ flex: 1, minWidth: 120, height: 50, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", padding: "4px 10px", background: "#fafbfc", border: "1px solid #eef1f4", borderRadius: 10 }}>
      <Text type="secondary" style={{ fontSize: 10.5 }}>{label}</Text>
      <div style={{ fontSize: strong ? 16 : 14, fontWeight: 650, color: color || "#0f172a", letterSpacing: -0.3, marginTop: 1 }}>{value}</div>
      {sub ? <Text type="secondary" style={{ fontSize: 10 }}>{sub}</Text> : null}
    </div>
  );
}
function MiniStat({ label, value, tone }) {
  return (
    <div style={{ padding: "8px 16px", background: "#fff", border: "1px solid #eef1f4", borderRadius: 10, minWidth: 104 }}>
      <div style={{ fontSize: 11.5, color: "#94a3b8" }}>{label}</div>
      <div style={{ fontSize: 17, fontWeight: 650, color: tone || "#0f172a", letterSpacing: -0.2 }}>{value}</div>
    </div>
  );
}
function KpiCard({ label, value, sub, icon, tone }) {
  return (
    <div style={{ flex: "1 1 200px", minWidth: 200, background: "#fff", border: "1px solid #eef1f4", borderRadius: 12, padding: "16px 18px" }}>
      <Flex align="center" gap={10} style={{ marginBottom: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: "#eff4ff", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
          {I(icon, { style: { fontSize: 14 } })}
        </div>
        <Text type="secondary" style={{ fontSize: 12.5 }}>{label}</Text>
      </Flex>
      <div style={{ fontSize: 24, fontWeight: 700, color: tone || "#0f172a", letterSpacing: -0.4 }}>{value}</div>
      {sub ? <Text type="secondary" style={{ fontSize: 11.5 }}>{sub}</Text> : null}
    </div>
  );
}
function ActivityItem({ item }) {
  return (
    <Flex align="flex-start" gap={12} style={{ padding: "10px 0" }}>
      <div style={{ width: 30, height: 30, borderRadius: 8, background: item.bg, color: item.tone, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
        {I(item.icon, { style: { fontSize: 13 } })}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, color: "#0f172a" }}>{item.text}</div>
        <Text type="secondary" style={{ fontSize: 11.5 }}>{item.time}</Text>
      </div>
    </Flex>
  );
}
function QuickAction({ icon, label, onClick, disabled }) {
  return (
    <Flex align="center" gap={12} onClick={disabled ? undefined : onClick}
      style={{ padding: "12px 14px", borderRadius: 10, border: "1px solid #eef1f4", cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.5 : 1, background: "#fff" }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: "#f1f5f9", color: "#475569", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
        {I(icon, { style: { fontSize: 14 } })}
      </div>
      <Text style={{ fontSize: 13.5, color: "#0f172a", flex: 1 }}>{label}</Text>
      {I("RightOutlined", { style: { fontSize: 11, color: "#94a3b8" } })}
    </Flex>
  );
}

/* ---------- left nav ---------- */
function navItems() {
  const mk = (key, icon, label) => ({ key, icon: I(icon), label });
  return [
    mk("dashboard", "DashboardOutlined", "Dashboard"),
    mk("facturas", "ProfileOutlined", "Pending invoices"),
    mk("facturas-pagadas", "CheckCircleOutlined", "Paid invoices"),
    mk("facturas-todas", "UnorderedListOutlined", "All invoices"),
    mk("facturas-cliente", "TeamOutlined", "Customer invoices"),
    mk("pagos-todos", "DollarOutlined", "All payments"),
    { type: "divider" },
    mk("importaciones", "CloudUploadOutlined", "Imports"),
    mk("activity", "HistoryOutlined", "Activity log"),
    mk("usuarios", "UserOutlined", "Users"),
  ];
}

/* ============================================================= *
 *  ACTIVITY LOG  — audit trail of user actions
 * ============================================================= */
function ActivityLogView() {
  const { message } = AntApp.useApp();
  const [search, setSearch] = useState("");
  const [userFilter, setUserFilter] = useState([]);
  const [typeFilter, setTypeFilter] = useState([]);
  const [dateRange, setDateRange] = useState(null);

  const userOptions = ACTIVITY_USERS.concat(["Sistema"]).map((u) => ({ value: u, label: u }));
  const typeOptions = Object.entries(ACTIVITY_TYPES).map(([k, v]) => ({ value: k, label: v.label }));

  const rows = ACTIVITY_LOG
    .filter((r) => !search || r.description.toLowerCase().includes(search.toLowerCase()) || r.user.toLowerCase().includes(search.toLowerCase()))
    .filter((r) => userFilter.length === 0 || userFilter.includes(r.user))
    .filter((r) => typeFilter.length === 0 || typeFilter.includes(r.type))
    .filter((r) => {
      if (!dateRange || !dateRange[0] || !dateRange[1]) return true;
      const d = dayjs(r.date, "MM/DD/YYYY");
      return !d.isBefore(dateRange[0], "day") && !d.isAfter(dateRange[1], "day");
    });

  const cols = [
    { title: "Date", width: 150, render: (_, r) => <Text style={{ fontSize: 12.5, fontFamily: mono }}>{r.date} · {r.time}</Text> },
    {
      title: "User", dataIndex: "user", width: 180,
      render: (v) => (
        <Flex align="center" gap={8}>
          <Avatar size={22} style={{ background: v === "Sistema" ? "#f1f5f9" : "#e0e7ff", color: v === "Sistema" ? "#64748b" : "#2563eb", fontSize: 11, fontWeight: 600 }}>
            {v.split(" ").map((p) => p[0]).slice(0, 2).join("")}
          </Avatar>
          <Text style={{ fontSize: 13 }}>{v}</Text>
        </Flex>
      ),
    },
    {
      title: "Type", dataIndex: "type", width: 170,
      render: (v) => <Tag color={ACTIVITY_TYPES[v].color} style={{ marginInlineEnd: 0 }}>{ACTIVITY_TYPES[v].label}</Tag>,
    },
    { title: "Description", dataIndex: "description", render: (v) => <Text style={{ fontSize: 13 }}>{v}</Text> },
  ];

  return (
    <div>
      <Flex justify="space-between" align="flex-start" style={{ marginBottom: 18 }} wrap gap={12}>
        <div>
          <Title level={3} style={{ margin: 0, color: "#0f172a" }}>Activity log</Title>
          <Text type="secondary">Audit trail of actions performed by users across invoices, payments, and imports.</Text>
        </div>
        <MiniStat label="Events" value={rows.length} tone="#2563eb" />
      </Flex>

      <Flex justify="space-between" align="center" style={{ marginBottom: 12 }} wrap gap={10}>
        <Flex gap={10} align="center" wrap>
          <Button icon={I("FileExcelOutlined", { style: { color: "#16a34a" } })}
            onClick={() => message.success("Exporting " + rows.length + " " + (rows.length === 1 ? "event" : "events") + " to Excel...")}>
            Export
          </Button>
          <RangePicker size="middle" value={dateRange} onChange={setDateRange} placeholder={["Start date", "End date"]} />
          <Select mode="multiple" allowClear value={userFilter} onChange={setUserFilter}
            placeholder="All users" style={{ minWidth: 180 }} options={userOptions} />
          <Select mode="multiple" allowClear value={typeFilter} onChange={setTypeFilter}
            placeholder="All movement types" style={{ minWidth: 210 }} options={typeOptions} />
        </Flex>
        <Input allowClear value={search} onChange={(e) => setSearch(e.target.value)}
          prefix={I("SearchOutlined", { style: { color: "#94a3b8" } })} placeholder="Search activity..."
          variant="filled" style={{ maxWidth: 280, minWidth: 220 }} />
      </Flex>

      <Table
        rowKey="id" columns={cols} dataSource={rows} pagination={{ pageSize: 12, showSizeChanger: false }}
        style={{ background: "#fff", borderRadius: 12, border: "1px solid #eef1f4", overflow: "hidden" }}
      />
    </div>
  );
}

/* ============================================================= *
 *  FACTURAS LIST  — entry point of the whole system
 * ============================================================= */
function FacturasList({ db, onOpen, only }) {
  const { message } = AntApp.useApp();
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState(null);
  const [statusFilter, setStatusFilter] = useState([]);

  const rows = INVOICES
    .map((inv) => {
      const roll = invoiceRollup(inv, db[inv.id]);
      const sk = invStatusKey(db[inv.id], roll);
      return { inv, roll, sk, pct: roll.total ? Math.round((roll.reconciled / roll.total) * 100) : 0 };
    })
    .filter((r) => (only === "pagada" ? r.sk === "pagada" : only === "pendiente" ? r.sk !== "pagada" : true))
    .filter((r) => !search || r.inv.qb.toLowerCase().includes(search.toLowerCase()))
    .filter((r) => statusFilter.length === 0 || statusFilter.includes(r.sk))
    .filter((r) => {
      if (!dateRange || !dateRange[0] || !dateRange[1]) return true;
      const d = dayjs(r.inv.imported, "MM/DD/YYYY");
      return !d.isBefore(dateRange[0], "day") && !d.isAfter(dateRange[1], "day");
    });

  const cols = [
    {
      title: "Invoice", dataIndex: ["inv", "qb"], width: 150,
      render: (_, r) => (
        <Flex align="center" gap={10}>
          <div style={{ width: 25, height: 25, borderRadius: 8, background: "#eff4ff", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {I("ProfileOutlined")}
          </div>
          <div style={{ lineHeight: 1.25 }}>
            <div style={{ fontWeight: 650, color: "#0f172a", fontFamily: mono }}>{r.inv.qb}</div>
          </div>
        </Flex>
      ),
    },
    { title: "Service week", dataIndex: ["inv", "week"], width: 160, render: (v) => <Text style={{ fontSize: 13 }}>{v}</Text> },
    { title: "Lines", align: "center", width: 80, render: (_, r) => r.inv.lines.length },
    { title: "Billed", align: "right", width: 120, render: (_, r) => <Text strong>{usd0(r.roll.billed)}</Text> },
    { title: "Applied", align: "right", width: 120, render: (_, r) => <Text style={{ color: "#16a34a" }}>{usd0(r.roll.applied)}</Text> },
    {
      title: "Outstanding", align: "right", width: 130,
      render: (_, r) => <Text style={{ color: r.roll.balance > 0.004 ? "#d97706" : "#94a3b8", fontWeight: r.roll.balance > 0.004 ? 600 : 400 }}>{usd0(r.roll.balance)}</Text>,
    },
    { title: "Status", width: 150, render: (_, r) => <Tag color={INV_STATUS[r.sk].color} style={{ marginInlineEnd: 0 }}>{INV_STATUS[r.sk].label}</Tag> },
    {
      title: "", width: 130, align: "right",
      render: (_, r) => (
        <Button type={r.sk === "pagada" ? "default" : "primary"} onClick={() => onOpen(r.inv.id)}>
          {r.sk === "pagada" ? "Review" : "Reconcile"} {I("ArrowRightOutlined")}
        </Button>
      ),
    },
  ];

  const totals = rows.reduce((a, r) => ({
    billed: a.billed + r.roll.billed, applied: a.applied + r.roll.applied,
    balance: a.balance + r.roll.balance, open: a.open + (r.sk === "pagada" ? 0 : 1),
  }), { billed: 0, applied: 0, balance: 0, open: 0 });

  return (
    <div>
      <Flex justify="space-between" align="flex-start" style={{ marginBottom: 18 }} wrap gap={12}>
        <div>
          <Title level={3} style={{ margin: 0, color: "#0f172a" }}>{only === "pagada" ? "Paid invoices" : only === "todas" ? "All invoices" : "Pending invoices"}</Title>
          <Text type="secondary">{only === "pagada"
            ? "Fully paid invoices. Open them to review reconciliation details."
            : only === "todas"
            ? "Complete view of all invoices, regardless of status."
            : "Pending or partially paid invoices. Select an invoice to match it with payments."}</Text>
        </div>
        <Flex gap={10} wrap>
          {only === "pagada"
            ? <MiniStat label="Facturas pagadas" value={rows.length} tone="#16a34a" />
            : only === "todas"
            ? <MiniStat label="Facturas totales" value={rows.length} tone="#2563eb" />
            : <MiniStat label="Facturas abiertas" value={totals.open} tone="#2563eb" />}
          <MiniStat label="Billed" value={usd0(totals.billed)} />
          <MiniStat label="Applied" value={usd0(totals.applied)} tone="#16a34a" />
          {only !== "pagada" ? <MiniStat label="Outstanding" value={usd0(totals.balance)} tone="#d97706" /> : null}
        </Flex>
      </Flex>
      <Flex justify="space-between" align="center" style={{ marginBottom: 12 }} wrap gap={10}>
        <Flex gap={10} align="center" wrap>
          <Button icon={I("FileExcelOutlined", { style: { color: "#16a34a" } })}
            onClick={() => message.success("Exporting " + rows.length + " " + (rows.length === 1 ? "invoice" : "invoices") + " to Excel...")}>
            Export
          </Button>
          <RangePicker size="middle" value={dateRange} onChange={setDateRange} placeholder={["Start date", "End date"]} />
          {only !== "pagada" ? (
            <Select
              mode="multiple" allowClear value={statusFilter} onChange={setStatusFilter}
              placeholder="All statuses" style={{ minWidth: 200 }}
              options={only === "todas"
                ? [{ value: "pendiente", label: "Pending" }, { value: "parcial", label: "Partial" }, { value: "pagada", label: "Paid" }]
                : [{ value: "pendiente", label: "Pending" }, { value: "parcial", label: "Partial" }]}
            />
          ) : null}
        </Flex>
        <Input allowClear value={search} onChange={(e) => setSearch(e.target.value)}
          prefix={I("SearchOutlined", { style: { color: "#94a3b8" } })} placeholder="Search invoice..."
          variant="filled" style={{ maxWidth: 280, minWidth: 220 }} />
      </Flex>
      <Table
        rowKey={(r) => r.inv.id} columns={cols} dataSource={rows} pagination={{ pageSize: 10, showSizeChanger: false }}
        onRow={(r) => ({ onClick: () => onOpen(r.inv.id), style: { cursor: "pointer" } })}
        style={{ background: "#fff", borderRadius: 12, border: "1px solid #eef1f4", overflow: "hidden" }}
      />
    </div>
  );
}

/* ============================================================= *
 *  TODOS LOS PAGOS  — flat ledger of every payment/claim across invoices
 * ============================================================= */
function PagosTodosList({ db, onOpenInvoice }) {
  const { message } = AntApp.useApp();
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState(null);
  const [statusFilter, setStatusFilter] = useState([]);
  const [insurerFilter, setInsurerFilter] = useState("todas");

  const all = useMemo(() => computeAllPayments(db), [db]);
  const insurerOptions = [{ value: "todas", label: "Todas las aseguradoras" }].concat(
    Array.from(new Set(INSURERS)).map((x) => ({ value: x, label: x }))
  );

  const rows = all
    .filter((r) => !search
      || r.patient.toLowerCase().includes(search.toLowerCase())
      || r.check.toLowerCase().includes(search.toLowerCase())
      || r.id.toLowerCase().includes(search.toLowerCase())
      || r.invQb.toLowerCase().includes(search.toLowerCase()))
    .filter((r) => statusFilter.length === 0 || statusFilter.includes(r.applied ? "aplicado" : "sinaplicar"))
    .filter((r) => insurerFilter === "todas" || r.insurer === insurerFilter)
    .filter((r) => {
      if (!dateRange || !dateRange[0] || !dateRange[1]) return true;
      const d = dayjs(r.date, "MM/DD/YYYY");
      return !d.isBefore(dateRange[0], "day") && !d.isAfter(dateRange[1], "day");
    });

  const totals = rows.reduce((a, r) => ({
    amount: a.amount + r.amount,
    applied: a.applied + (r.applied ? 1 : 0),
    sinAplicar: a.sinAplicar + (r.applied ? 0 : 1),
  }), { amount: 0, applied: 0, sinAplicar: 0 });

  const cols = [
    { title: "Claim ID", dataIndex: "id", width: 106, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
    { title: "Date", dataIndex: "date", width: 96, render: (v) => <Text type="secondary" style={{ fontSize: 12.5 }}>{v}</Text> },
    { title: "Check #", dataIndex: "check", width: 100, render: (v) => <Text style={{ fontSize: 12.5 }}>{v}</Text> },
    { title: "Insurer", dataIndex: "insurer", width: 150, render: (v) => <Text style={{ fontSize: 12.5 }}>{v}</Text> },
    { title: "Patient", dataIndex: "patient", width: 180, render: (v) => <Text style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{v}</Text> },
    { title: "Insured ID", dataIndex: "sdp", width: 130, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
    { title: "Amount", dataIndex: "amount", align: "right", width: 110, render: (v) => <Text strong>{usd(v)}</Text> },
    {
      title: "Status", width: 130,
      render: (_, r) => r.applied
        ? <Tag color="green" style={{ marginInlineEnd: 0 }}>Applied</Tag>
        : <Tag color="gold" style={{ marginInlineEnd: 0 }}>Not applied</Tag>,
    },
  ];

  return (
    <div>
      <Flex justify="space-between" align="flex-start" style={{ marginBottom: 18 }} wrap gap={12}>
        <div>
          <Title level={3} style={{ margin: 0, color: "#0f172a" }}>All payments</Title>
          <Text type="secondary">All payments received, applied or not, across any invoice.</Text>
        </div>
        <Flex gap={10} wrap>
          <MiniStat label="Total payments" value={rows.length} tone="#2563eb" />
          <MiniStat label="Total amount" value={usd0(totals.amount)} />
          <MiniStat label="Applied" value={totals.applied} tone="#16a34a" />
          <MiniStat label="Unapplied" value={totals.sinAplicar} tone="#d97706" />
        </Flex>
      </Flex>
      <Flex justify="space-between" align="center" style={{ marginBottom: 12 }} wrap gap={10}>
        <Flex gap={10} align="center" wrap>
          <Button icon={I("FileExcelOutlined", { style: { color: "#16a34a" } })}
            onClick={() => message.success("Exporting " + rows.length + " " + (rows.length === 1 ? "payment" : "payments") + " to Excel...")}>
            Export
          </Button>
          <RangePicker size="middle" value={dateRange} onChange={setDateRange} placeholder={["Fecha inicio", "Fecha fin"]} />
          <Select
            mode="multiple" allowClear value={statusFilter} onChange={setStatusFilter}
            placeholder="Todos los estados" style={{ minWidth: 200 }}
            options={[{ value: "aplicado", label: "Applied" }, { value: "sinaplicar", label: "Unapplied" }]}
          />
          <Select value={insurerFilter} onChange={setInsurerFilter} options={insurerOptions} style={{ minWidth: 210 }} suffixIcon={I("FilterOutlined")} />
        </Flex>
        <Input allowClear value={search} onChange={(e) => setSearch(e.target.value)}
          prefix={I("SearchOutlined", { style: { color: "#94a3b8" } })} placeholder="Search patient, check #, claim..."
          variant="filled" style={{ maxWidth: 300, minWidth: 220 }} />
      </Flex>
      <Table
        rowKey="key" columns={cols} dataSource={rows} pagination={{ pageSize: 12, showSizeChanger: false }}
        style={{ background: "#fff", borderRadius: 12, border: "1px solid #eef1f4", overflow: "hidden" }}
      />
    </div>
  );
}

/* ============================================================= *
 *  FACTURAS CLIENTE  — flat ledger of every line/patient across invoices
 * ============================================================= */
function FacturasClienteList({ db, actions }) {
  const { message } = AntApp.useApp();
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState(null);
  const [selRow, setSelRow] = useState(null);

  const all = useMemo(() => computeAllPatientLines(db), [db]);

  const rows = all
    .filter((r) => !search
      || r.name.toLowerCase().includes(search.toLowerCase())
      || r.sdp.toLowerCase().includes(search.toLowerCase())
      || r.invQb.toLowerCase().includes(search.toLowerCase()))
    .filter((r) => {
      if (!dateRange || !dateRange[0] || !dateRange[1]) return true;
      const d = dayjs(r.invDate, "MM/DD/YYYY");
      return !d.isBefore(dateRange[0], "day") && !d.isAfter(dateRange[1], "day");
    });

  const totals = rows.reduce((a, r) => ({
    billed: a.billed + r.billed, applied: a.applied + r.appliedTotal, balance: a.balance + r.balance,
  }), { billed: 0, applied: 0, balance: 0 });
  const patientCount = new Set(rows.map((r) => r.sdp)).size;

  const selInv = selRow ? INV_BY_ID[selRow.invId] : null;
  const selLine = selInv ? selInv.lines.find((l) => l.key === selRow.lineKey) : null;
  const selDbInv = selInv ? db[selInv.id] : null;

  const cols = [
    { title: "Patient", dataIndex: "name", width: 190, render: (v) => <Text style={{ fontWeight: 600, color: "#0f172a", fontSize: 13.5 }}>{v}</Text> },
    { title: "Insured ID", dataIndex: "sdp", width: 150, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
    { title: "QuickBooks ID", dataIndex: "invQb", width: 130, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5, color: "#2563eb" }}>{v}</Text> },
    { title: "Billed", dataIndex: "billed", align: "right", width: 110, render: (v) => <Text strong>{usd(v)}</Text> },
    { title: "Total applied", dataIndex: "appliedTotal", align: "right", width: 120, render: (v) => <Text style={{ color: v > 0 ? "#16a34a" : "#94a3b8" }}>{usd(v)}</Text> },
    {
      title: "Outstanding", dataIndex: "balance", align: "right", width: 130,
      render: (v) => <Text style={{ color: v > 0.004 ? "#d97706" : "#94a3b8", fontWeight: v > 0.004 ? 600 : 400 }}>{usd(v)}</Text>,
    },
    { title: "Status", dataIndex: "status", width: 168, render: (v) => <Tag color={STATUS[v].color} style={{ marginInlineEnd: 0 }}>{STATUS[v].label}</Tag> },
    { title: "Last payment", dataIndex: "last", width: 108, render: (v) => v ? <Text type="secondary" style={{ fontSize: 12.5 }}>{v}</Text> : <Text type="secondary">—</Text> },
    {
      title: "Applied payments", dataIndex: "count", align: "center", width: 84,
      render: (v) => v > 0 ? <Badge count={v} color="#2563eb" style={{ boxShadow: "none" }} /> : <Text type="secondary">—</Text>,
    },
  ];

  return (
    <div>
      <Flex justify="space-between" align="flex-start" style={{ marginBottom: 18 }} wrap gap={12}>
        <div>
          <Title level={3} style={{ margin: 0, color: "#0f172a" }}>Customer invoices</Title>
          <Text type="secondary">Billed by patient, across all invoices. Select a row to open its invoice.</Text>
        </div>
        <Flex gap={10} wrap>
          <MiniStat label="Patients" value={patientCount} tone="#2563eb" />
          <MiniStat label="Billed" value={usd0(totals.billed)} />
          <MiniStat label="Applied" value={usd0(totals.applied)} tone="#16a34a" />
          <MiniStat label="Outstanding" value={usd0(totals.balance)} tone="#d97706" />
        </Flex>
      </Flex>
      <Flex justify="space-between" align="center" style={{ marginBottom: 12 }} wrap gap={10}>
        <Flex gap={10} align="center" wrap>
          <Button icon={I("FileExcelOutlined", { style: { color: "#16a34a" } })}
            onClick={() => message.success("Exporting " + rows.length + " " + (rows.length === 1 ? "record" : "records") + " to Excel...")}>
            Export
          </Button>
          <RangePicker size="middle" value={dateRange} onChange={setDateRange} placeholder={["Start date", "End date"]} />
        </Flex>
        <Input allowClear value={search} onChange={(e) => setSearch(e.target.value)}
          prefix={I("SearchOutlined", { style: { color: "#94a3b8" } })} placeholder="Search patient, Insured ID or invoice..."
          variant="filled" style={{ maxWidth: 300, minWidth: 220 }} />
      </Flex>
      <Table
        rowKey="key" columns={cols} dataSource={rows} pagination={{ pageSize: 12, showSizeChanger: false }} scroll={{ x: "max-content" }}
        onRow={(r) => ({ onClick: () => setSelRow({ invId: r.invId, lineKey: r.lineKey }), style: { cursor: "pointer" } })}
        style={{ background: "#fff", borderRadius: 12, border: "1px solid #eef1f4", overflow: "hidden" }}
      />
      <Drawer
        open={!!selRow}
        onClose={() => setSelRow(null)}
        width="65vw"
        maskClosable
        title={selLine ? (
          <Flex align="center" gap={10}>
            <Text type="secondary" style={{ fontSize: 12.5, fontWeight: 400 }}>Conciliación · {selInv.qb} ·</Text>
            <Text strong style={{ fontSize: 15 }}>{selLine.name}</Text>
          </Flex>
        ) : ""}
        styles={{ body: { padding: 0, background: "#f6f7f9" }, header: { borderBottom: "1px solid #eef1f4" } }}
      >
        {selLine ? <LineDetail key={selRow.invId + ":" + selRow.lineKey} inv={selInv} line={selLine} dbInv={selDbInv} actions={actions} onClose={() => setSelRow(null)} /> : null}
      </Drawer>
    </div>
  );
}

/* ============================================================= *
 *  DASHBOARD  — ¿qué debo hacer primero hoy?
 * ============================================================= */
function Dashboard({ db, onOpenInvoice, onNav, onImport }) {
  const d = useMemo(() => computeDashboard(db), [db]);

  const paidRows = useMemo(() => {
    return INVOICES
      .map((inv) => {
        const dbInv = db[inv.id];
        const roll = invoiceRollup(inv, dbInv);
        const sk = invStatusKey(dbInv, roll);
        return { inv, roll, sk };
      })
      .filter((r) => r.sk === "pagada")
      .sort((a, b) => new Date(b.inv.imported) - new Date(a.inv.imported))
      .slice(0, 5);
  }, [db]);

  const paidCols = [
    { title: "QuickBooks ID", width: 120, render: (_, r) => <Text strong style={{ fontFamily: mono }}>{r.inv.qb}</Text> },
    { title: "Week", width: 150, render: (_, r) => <Text style={{ fontSize: 13 }}>{r.inv.week}</Text> },
    { title: "Clients", align: "center", width: 90, render: (_, r) => r.inv.lines.length },
    { title: "Billed", align: "right", width: 110, render: (_, r) => <Text strong>{usd0(r.roll.billed)}</Text> },
    { title: "Applied", align: "right", width: 110, render: (_, r) => <Text style={{ color: "#16a34a" }}>{usd0(r.roll.applied)}</Text> },
    { title: "Status", width: 140, render: (_, r) => <Tag color={INV_STATUS[r.sk].color} style={{ marginInlineEnd: 0 }}>{INV_STATUS[r.sk].label}</Tag> },
    { title: "Date", width: 110, render: (_, r) => <Text type="secondary" style={{ fontSize: 12.5 }}>{r.inv.imported}</Text> },
    {
      title: "", width: 140, align: "right",
      render: (_, r) => (
        <Button icon={I("ArrowRightOutlined")} onClick={() => onOpenInvoice(r.inv.id)}>
          Revisar
        </Button>
      ),
    },
  ];

  return (
    <div>
      <Flex justify="space-between" align="flex-start" style={{ marginBottom: 20 }} wrap gap={12}>
        <div>
          <Title level={3} style={{ margin: 0, color: "#0f172a" }}>Dashboard</Title>
          <Text type="secondary">Here's what needs your attention today.</Text>
        </div>
        <Button type="primary" icon={I("InboxOutlined")} onClick={onImport}>Import file</Button>
      </Flex>

      {/* 1 — general portfolio status */}
      <Flex gap={12} wrap style={{ marginBottom: 24 }}>
        <KpiCard icon="ProfileOutlined" label="Pending invoices" value={d.activas} />
        <KpiCard icon="ExclamationCircleOutlined" label="With outstanding balance" value={d.conSaldo} tone={d.conSaldo > 0 ? "#d97706" : undefined} />
        <KpiCard icon="DollarOutlined" label="Total outstanding" value={usd0(d.totalPendiente)} tone={d.totalPendiente > 0 ? "#d97706" : undefined} />
        <KpiCard icon="InboxOutlined" label="Unapplied payments" value={d.pagosCount} sub={usd0(d.pagosMonto)} tone={d.pagosCount > 0 ? "#d97706" : undefined} />
      </Flex>

      {/* 2 — Recently paid invoices */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 10 }}>
          <Text strong style={{ fontSize: 15, color: "#0f172a" }}>Recently paid invoices</Text>
          <div><Text type="secondary" style={{ fontSize: 12.5 }}>The 5 most recent fully reconciled invoices.</Text></div>
        </div>
        {paidRows.length === 0 ? (
          <div style={{ background: "#fff", border: "1px solid #eef1f4", borderRadius: 12, padding: 32 }}>
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No paid invoices yet." />
          </div>
        ) : (
          <Table
            rowKey={(r) => r.inv.id} columns={paidCols} dataSource={paidRows} pagination={false} scroll={{ x: "max-content" }}
            style={{ background: "#fff", borderRadius: 12, border: "1px solid #eef1f4" }}
          />
        )}
      </div>

    </div>
  );
}

/* ---------- section shell + evidence chips ---------- */
function Section({ n, title, hint, extra, children }) {
  return (
    <div style={{ background: "#fff", border: "1px solid #eef1f4", borderRadius: 12, marginBottom: 14 }}>
      <Flex align="center" justify="space-between" gap={12} style={{ padding: "13px 16px", borderBottom: "1px solid #f1f5f9" }} wrap>
        <Flex align="center" gap={10}>
          <div style={{ lineHeight: 1.25 }}>
            <Text strong style={{ fontSize: 14, color: "#0f172a" }}>{title}</Text>
            {hint ? <div><Text type="secondary" style={{ fontSize: 11.5 }}>{hint}</Text></div> : null}
          </div>
        </Flex>
        {extra}
      </Flex>
      <div style={{ padding: 16 }}>{children}</div>
    </div>
  );
}
const reasonChips = (reasons) => (
  <Flex gap={4} wrap>
    {(reasons || []).map((k) => (
      <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 10.5, color: "#15803d", background: "#f0fdf4", border: "1px solid #dcfce7", borderRadius: 6, padding: "1px 6px", whiteSpace: "nowrap" }}>
        {I("CheckOutlined", { style: { fontSize: 9 } })} {REASONS[k]}
      </span>
    ))}
  </Flex>
);

/* ============================================================= *
 *  LINE DETAIL  — the full reconciliation tool (Drawer body)
 * ============================================================= */
function LineDetail({ inv, line, dbInv, actions, onClose }) {
  const { message } = AntApp.useApp();
  const [sel2, setSel2] = useState([]);
  const [sel3, setSel3] = useState([]);
  const [amounts2, setAmounts2] = useState({});
  const [amounts3, setAmounts3] = useState({});
  const [q3, setQ3] = useState("");
  const [tab1, setTab1] = useState("suggested");
  const [insF, setInsF] = useState("todas");

  const comp = computeLine(inv, line, dbInv);
  const avail = availableClaims(line, dbInv);
  const suggested = avail.filter((c) => c.suggested);
  const others = avail.filter((c) => !c.suggested);
  const remaining = Math.max(0, comp.balance);
  const sugAmt = (c) => r2(Math.min(c.amount, remaining));
  const st = STATUS[comp.status];
  const balPositive = comp.balance > 0.004;
  const diff = comp.balance;

  const apply = (ids, clear, amounts) => {
    if (!ids.length) return;
    actions.apply(inv.id, line.key, ids);
    if (amounts) ids.forEach((id) => { if (amounts[id] != null) actions.setAmount(inv.id, line.key, id, amounts[id]); });
    message.success(ids.length + (ids.length === 1 ? " pago aplicado a " : " pagos aplicados a ") + line.name);
    clear();
  };

  const handleSave = () => {
    const ids = tab1 === "suggested" ? sel2 : sel3;
    const clear = tab1 === "suggested" ? () => { setSel2([]); setAmounts2({}); } : () => { setSel3([]); setAmounts3({}); };
    if (ids.length) apply(ids, clear, tab1 === "suggested" ? amounts2 : amounts3);
    onClose && onClose();
  };

  /* --- Section 2: suggested matches --- */
  const matchCols = [
    { title: "Claim ID", dataIndex: "id", width: 106, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
    { title: "Date", dataIndex: "date", width: 96, render: (v) => <Text type="secondary" style={{ fontSize: 12.5 }}>{v}</Text> },
    { title: "Check #", dataIndex: "check", width: 96, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
    { title: "Insurer", dataIndex: "insurer", width: 150, render: (v) => <Text style={{ fontSize: 12.5 }}>{v}</Text> },
    { title: "Payment amount", dataIndex: "amount", width: 118, align: "right", render: (v) => <Text strong style={{ fontSize: 12.5 }}>{usd(v)}</Text> },
    {
      title: "Amount to apply", key: "sug", width: 140, align: "right",
      render: (_, c) => {
        const isSel = sel2.includes(c.id);
        const val = amounts2[c.id] != null ? amounts2[c.id] : sugAmt(c);
        return isSel ? (
          <InputNumber
            size="small" value={val} min={0} max={c.amount} controls={false}
            style={{ width: 108, textAlign: "right" }}
            formatter={(x) => (x === "" || x == null ? "" : "$" + Number(x).toFixed(2))}
            parser={(x) => x.replace(/[^0-9.]/g, "")}
            onClick={(e) => e.stopPropagation()}
            onChange={(nv) => setAmounts2((s) => ({ ...s, [c.id]: nv == null ? 0 : nv }))}
          />
        ) : (
          <Text style={{ fontSize: 12.5, color: "#94a3b8" }}>{usd(val)}</Text>
        );
      },
    },
  ];

  /* --- Section 3: manual search over other claims --- */
  const filtered = others
    .filter((c) => insF === "todas" || c.insurer === insF)
    .filter((c) => {
      if (!q3) return true;
      const s = q3.toLowerCase();
      return c.id.includes(q3) || c.check.toLowerCase().includes(s) || c.date.includes(q3) || c.insurer.toLowerCase().includes(s);
    });
  const otherCols = [
    { title: "Claim ID", dataIndex: "id", width: 106, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
    { title: "Date", dataIndex: "date", width: 96, render: (v) => <Text type="secondary" style={{ fontSize: 12.5 }}>{v}</Text> },
    { title: "Check #", dataIndex: "check", width: 96, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
    { title: "Insurer", dataIndex: "insurer", width: 150, render: (v) => <Text style={{ fontSize: 12.5 }}>{v}</Text> },
    { title: "Payment amount", dataIndex: "amount", width: 118, align: "right", render: (v) => <Text strong style={{ fontSize: 12.5 }}>{usd(v)}</Text> },
    {
      title: "Amount to apply", key: "sug3", width: 140, align: "right",
      render: (_, c) => {
        const isSel = sel3.includes(c.id);
        const val = amounts3[c.id] != null ? amounts3[c.id] : sugAmt(c);
        return isSel ? (
          <InputNumber
            size="small" value={val} min={0} max={c.amount} controls={false}
            style={{ width: 108, textAlign: "right" }}
            formatter={(x) => (x === "" || x == null ? "" : "$" + Number(x).toFixed(2))}
            parser={(x) => x.replace(/[^0-9.]/g, "")}
            onClick={(e) => e.stopPropagation()}
            onChange={(nv) => setAmounts3((s) => ({ ...s, [c.id]: nv == null ? 0 : nv }))}
          />
        ) : (
          <Text style={{ fontSize: 12.5, color: "#94a3b8" }}>{usd(val)}</Text>
        );
      },
    },
  ];
  const insurerOptions = [{ value: "todas", label: "Todas las aseguradoras" }].concat(
    Array.from(new Set(line.pool.map((c) => c.insurer))).map((x) => ({ value: x, label: x }))
  );

  /* --- Section 4: applied claims --- */
  const appliedRows = comp.appliedArr.map((a) => {
    const c = claimById(line, a.claimId);
    return { key: a.claimId, id: a.claimId, date: c ? c.date : "—", check: c ? c.check : "—", insurer: c ? c.insurer : "—", claimAmount: c ? c.amount : 0, applied: a.amount };
  });
  const appliedCols = [
    { title: "Claim ID", dataIndex: "id", width: 106, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
    { title: "Date", dataIndex: "date", width: 96, render: (v) => <Text type="secondary" style={{ fontSize: 12.5 }}>{v}</Text> },
    { title: "Insurer", dataIndex: "insurer", width: 150, render: (v) => <Text style={{ fontSize: 12.5 }}>{v}</Text> },
    { title: "Claim amount", dataIndex: "claimAmount", width: 128, align: "right", render: (v) => <Text type="secondary" style={{ fontSize: 12.5 }}>{usd(v)}</Text> },
    {
      title: "Applied amount", dataIndex: "applied", width: 140, align: "right",
      render: (v, r) => (
        <InputNumber
          size="small" value={v} min={0} max={r.claimAmount} controls={false}
          style={{ width: 108, textAlign: "right" }}
          formatter={(x) => (x === "" || x == null ? "" : "$" + Number(x).toFixed(2))}
          parser={(x) => x.replace(/[^0-9.]/g, "")}
          onChange={(nv) => actions.setAmount(inv.id, line.key, r.id, nv == null ? 0 : nv)}
        />
      ),
    },
    {
      title: "", width: 78, align: "center",
      render: (_, r) => (
        <Button type="text" danger icon={I("DeleteOutlined")}
          onClick={() => { actions.remove(inv.id, line.key, r.id); message.info("Relación eliminada"); }}>
          Quitar
        </Button>
      ),
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <div style={{ padding: 20, flex: 1, overflow: "auto" }}>
      {/* line summary (no header — drawer title already names the patient) */}
      <div style={{ background: "#fff", border: "1px solid #eef1f4", borderRadius: 12, marginBottom: 14, padding: 16 }}>
        <Flex align="flex-start" gap={12} justify="space-between">
          <Flex align="center" gap={12}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "#f1f5f9", color: "#475569", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flex: "none" }}>
              {line.first[0]}{line.last[0]}
            </div>
            <div style={{ lineHeight: 1.3 }}>
              <Flex align="center" gap={9}>
                <Text strong style={{ fontSize: 16, color: "#0f172a" }}>{line.name}</Text>
                <Tag color={st.color} style={{ marginInlineEnd: 0 }}>{st.label}</Tag>
              </Flex>
              <Text type="secondary" style={{ fontFamily: mono, fontSize: 12.5 }}>SDP / Insured ID · {line.sdp}</Text>
            </div>
          </Flex>
          <Flex gap={12} wrap style={{ maxWidth: "50%", justifyContent: "flex-end" }}>
            <StatBox label="Total facturado" value={usd(line.billed)} />
            <StatBox label="Total applied" value={usd(comp.appliedTotal)} color="#16a34a" />
            {comp.adjustment > 0.004 ? <StatBox label="Ajuste" value={usd(comp.adjustment)} color="#0891b2" /> : null}
            <StatBox label="Outstanding" value={usd(comp.balance)} color={balPositive ? "#d97706" : "#16a34a"} strong />
          </Flex>
        </Flex>
      </div>

      {/* 1 — suggested matches (auto-reconciliation as evidence, not a decision) */}
      {/* 1 — unified matches view with segment */}
      <Section n="1" title="Select payments to apply">
        <Flex gap={12} vertical>
          <Segmented
            value={tab1}
            onChange={setTab1}
            options={[
              { label: "Possible matches", value: "suggested" },
              { label: "All payments", value: "all" },
            ]}
            style={{ alignSelf: "flex-start" }}
          />
          
          {tab1 === "suggested" ? (
            <>
              {suggested.length === 0 ? (
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={<Text type="secondary" style={{ fontSize: 12.5 }}>El sistema no encontró coincidencias automáticas. Usa la pestaña "All payments".</Text>} />
              ) : (
                <>
                  <Text type="secondary" style={{ fontSize: 12 }}>Se encontraron {suggested.length} {suggested.length === 1 ? "posible pago. Revisa la evidencia y decide." : "posibles pagos. Revisa la evidencia y decide."}</Text>
                  <Table size="small" rowKey="id" columns={matchCols} dataSource={suggested} pagination={false} scroll={{ x: "max-content" }}
                    rowSelection={{ selectedRowKeys: sel2, onChange: setSel2 }}
                    onRow={(rec) => ({ onClick: () => setSel2((s) => s.includes(rec.id) ? s.filter((x) => x !== rec.id) : [...s, rec.id]), style: { cursor: "pointer" } })} />
                </>
              )}
            </>
          ) : (
            <>
              <Flex gap={8} style={{ marginBottom: 12 }} wrap>
                <Input allowClear size="small" value={q3} onChange={(e) => setQ3(e.target.value)}
                  prefix={I("SearchOutlined", { style: { color: "#94a3b8" } })} placeholder="Search Payment ID, Check #, date…" style={{ flex: 1, minWidth: 200 }} />
                <Select size="small" value={insF} onChange={setInsF} options={insurerOptions} style={{ width: 210 }} suffixIcon={I("FilterOutlined")} />
              </Flex>
              {filtered.length === 0 ? (
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={<Text type="secondary" style={{ fontSize: 12.5 }}>{others.length === 0 ? "No hay otros pagos registrados para este paciente." : "Ningún pago coincide con la búsqueda."}</Text>} />
              ) : (
                <>
                  <Table size="small" rowKey="id" columns={otherCols} dataSource={filtered} pagination={false} scroll={{ x: "max-content" }}
                    rowSelection={{ selectedRowKeys: sel3, onChange: setSel3 }}
                    onRow={(rec) => ({ onClick: () => setSel3((s) => s.includes(rec.id) ? s.filter((x) => x !== rec.id) : [...s, rec.id]), style: { cursor: "pointer" } })} />
                </>
              )}
            </>
          )}
        </Flex>
      </Section>

      {/* 2 — previously applied payments */}
      <Section n="2" title="Previously applied payments">
        {appliedRows.length === 0 ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={<Text type="secondary" style={{ fontSize: 12.5 }}>No hay pagos aplicados para esta línea.</Text>} />
        ) : (
          <>
            <Text type="secondary" style={{ fontSize: 12 }}>Se encontraron {appliedRows.length} {appliedRows.length === 1 ? "pago aplicado" : "pagos aplicados"}. Puedes desaplicar un pago si fue aplicado por error.</Text>
            <Table size="small" rowKey="id" columns={[
              { title: "Claim ID", dataIndex: "id", width: 106, render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
              { title: "Date", dataIndex: "date", width: 96, render: (v) => <Text type="secondary" style={{ fontSize: 12.5 }}>{v}</Text> },
              { title: "Check #", dataIndex: "check", width: 96, render: (v) => <Text style={{ fontSize: 12.5 }}>{v}</Text> },
              { title: "Insurer", dataIndex: "insurer", width: 150, render: (v) => <Text style={{ fontSize: 12.5 }}>{v}</Text> },
              { title: "Claim amount", dataIndex: "claimAmount", width: 128, align: "right", render: (v) => <Text type="secondary" style={{ fontSize: 12.5 }}>{usd(v)}</Text> },
              { title: "Applied amount", dataIndex: "applied", width: 140, align: "right", render: (v) => <Text style={{ fontSize: 12.5, fontWeight: 600, color: "#16a34a" }}>{usd(v)}</Text> },
              {
                title: "", width: 78, align: "center",
                render: (_, r) => (
                  <Button type="text" danger icon={I("DeleteOutlined")}
                    onClick={() => { actions.remove(inv.id, line.key, r.id); message.info("Pago desaplicado"); }}>
                    Desaplicar
                  </Button>
                ),
              },
            ]} dataSource={appliedRows} pagination={false} scroll={{ x: "max-content" }} />
          </>
        )}
      </Section>
    </div>

    <div style={{ padding: "12px 20px", borderTop: "1px solid #eef1f4", background: "#fff", display: "flex", justifyContent: "flex-end", gap: 8, flex: "none" }}>
      <Button onClick={onClose}>Cancelar</Button>
      <Button type="primary" icon={I("SaveOutlined")} onClick={handleSave}>Guardar</Button>
    </div>
    </div>
  );
}

/* ============================================================= *
 *  INVOICE WORKSPACE  — top level lines + bottom detail
 * ============================================================= */
function InvoiceWorkspace({ inv, db, actions, onBack, q, initialLineKey }) {
  const { message, modal } = AntApp.useApp();
  const dbInv = db[inv.id];
  const [selKey, setSelKey] = useState(initialLineKey || null);

  const roll = invoiceRollup(inv, dbInv);
  const pct = roll.total ? Math.round((roll.reconciled / roll.total) * 100) : 0;

  const rows = inv.lines
    .map((l) => ({ line: l, comp: computeLine(inv, l, dbInv) }))
    .filter((r) => !q || r.line.name.toLowerCase().includes(q.toLowerCase()) || r.line.sdp.toLowerCase().includes(q.toLowerCase()));

  const selected = selKey ? inv.lines.find((l) => l.key === selKey) : null;

  const toDOS = inv.dos;
  const fromDOS = dayjs(inv.dos, "MM/DD/YYYY").subtract(6, "day").format("MM/DD/YYYY");

  const cols = [
    {
      title: "First name", width: 110,
      render: (_, r) => (
        <div style={{ fontWeight: 600, color: "#0f172a", fontSize: 13.5 }}>{r.line.first}</div>
      ),
    },
    {
      title: "Last name", width: 130,
      render: (_, r) => (
        <div style={{ fontWeight: 600, color: "#0f172a", fontSize: 13.5 }}>{r.line.last}</div>
      ),
    },
    { title: "From DOS", width: 100, render: () => <Text type="secondary" style={{ fontSize: 12.5 }}>{fromDOS}</Text> },
    { title: "To DOS", width: 100, render: () => <Text type="secondary" style={{ fontSize: 12.5 }}>{toDOS}</Text> },
    { title: "SDP / Insured ID", width: 150, render: (_, r) => <Text style={{ fontFamily: mono }}>{r.line.sdp}</Text> },
    { title: "Billed", align: "right", width: 110, render: (_, r) => <Text strong>{usd(r.line.billed)}</Text> },
    { title: "Total applied", align: "right", width: 120, render: (_, r) => <Text style={{ color: r.comp.appliedTotal > 0 ? "#16a34a" : "#94a3b8" }}>{usd(r.comp.appliedTotal)}</Text> },
    {
      title: "Outstanding", align: "right", width: 130,
      render: (_, r) => <Text style={{ color: r.comp.balance > 0.004 ? "#d97706" : "#94a3b8", fontWeight: r.comp.balance > 0.004 ? 600 : 400 }}>{usd(r.comp.balance)}</Text>,
    },
    { title: "Status", width: 168, render: (_, r) => <Tag color={STATUS[r.comp.status].color} style={{ marginInlineEnd: 0 }}>{STATUS[r.comp.status].label}</Tag> },
    { title: "Last payment", width: 108, render: (_, r) => r.comp.last ? <Text type="secondary" style={{ fontSize: 12.5 }}>{r.comp.last}</Text> : <Text type="secondary">—</Text> },
    {
      title: "Applied payments", align: "center", width: 84,
      render: (_, r) => r.comp.count > 0
        ? <Badge count={r.comp.count} color="#2563eb" style={{ boxShadow: "none" }} />
        : <Text type="secondary">—</Text>,
    },
  ];

  const finalize = () => {
    modal.confirm({
      title: "Finalizar factura " + inv.qb,
      icon: I("CheckCircleFilled"),
      content: "Todas las líneas están a saldo cero. La factura quedará marcada como conciliada y volverás al listado.",
      okText: "Finalize invoice", cancelText: "Cancel",
      onOk: () => { actions.finalize(inv.id); message.success("Factura " + inv.qb + " conciliada"); onBack(); },
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* invoice header */}
      <Flex justify="space-between" align="flex-start" style={{ marginBottom: 14 }} wrap gap={12}>
        <div>
          <Button type="text" size="small" icon={I("ArrowLeftOutlined")} onClick={onBack} style={{ marginLeft: -8, marginBottom: 4, color: "#64748b" }}>
            Todas las facturas
          </Button>
          <Flex align="center" gap={11}>
            <Title level={3} style={{ margin: 0, color: "#0f172a", fontFamily: mono }}>{inv.qb}</Title>
            {dbInv.finalized
              ? <Tag color="green">Conciliada</Tag>
              : <Tag color="blue" bordered={false} style={{ fontWeight: 500 }}>Modo conciliación</Tag>}
          </Flex>
          <Space size={16} style={{ marginTop: 4 }}>
            <Text type="secondary" style={{ fontSize: 12.5 }}>{I("CalendarOutlined")} Semana {inv.week}</Text>
            <Text type="secondary" style={{ fontSize: 12.5 }}>{I("CloudUploadOutlined")} {inv.source}</Text>
            <Text type="secondary" style={{ fontSize: 12.5 }}>{inv.lines.length} líneas</Text>
          </Space>
        </div>
        <Flex gap={10} align="center" wrap>
          <MiniStat label="Billed" value={usd0(roll.billed)} />
          <MiniStat label="Applied" value={usd0(roll.applied)} tone="#16a34a" />
          <MiniStat label="Outstanding" value={usd0(roll.balance)} tone={roll.balance > 0.004 ? "#d97706" : "#16a34a"} />
          <Tooltip title={roll.finalizable ? "" : "Aún hay líneas con saldo pendiente"}>
            <Button type="primary" size="large" disabled={!roll.finalizable || dbInv.finalized} icon={I("CheckOutlined")} onClick={finalize}>
              Finalizar factura
            </Button>
          </Tooltip>
        </Flex>
      </Flex>

      {/* progress bar */}
      <div style={{ marginBottom: 14 }}>
        <Progress percent={pct} size={{ height: 8 }} strokeColor="#2563eb" showInfo={false} />
        <Text type="secondary" style={{ fontSize: 12 }}>{roll.reconciled} de {roll.total} líneas a saldo cero · Cuando todas lleguen a cero, la factura queda conciliada.</Text>
      </div>

      {/* invoice lines — full height */}
      <div style={{ flex: 1, minHeight: 0, background: "#fff", borderRadius: 12, border: "1px solid #eef1f4", overflow: "auto" }}>
        <Table
          size="small"
          rowKey={(r) => r.line.key} columns={cols} dataSource={rows} pagination={false} sticky
          rowClassName={(r) => (r.line.key === selKey ? "row-active" : "")}
          onRow={(r) => ({ onClick: () => setSelKey(r.line.key), style: { cursor: "pointer" } })}
        />
      </div>

      {/* full reconciliation tool as a Drawer */}
      <Drawer
        open={!!selected}
        onClose={() => setSelKey(null)}
        width="65vw"
        maskClosable
        title={selected ? (
          <Flex align="center" gap={10}>
            <Text type="secondary" style={{ fontSize: 12.5, fontWeight: 400 }}>Conciliación · {inv.qb} ·</Text>
            <Text strong style={{ fontSize: 15 }}>{selected.name}</Text>
          </Flex>
        ) : ""}
        styles={{ body: { padding: 0, background: "#f6f7f9" }, header: { borderBottom: "1px solid #eef1f4" } }}
      >
        {selected ? <LineDetail key={selKey} inv={inv} line={selected} dbInv={dbInv} actions={actions} onClose={() => setSelKey(null)} /> : null}
      </Drawer>
    </div>
  );
}

/* ============================================================= *
 *  IMPORTACIONES  — historial simple del módulo
 * ============================================================= */
function ImportacionesModule({ onImport }) {
  return (
    <div>
      <Flex justify="space-between" align="flex-start" style={{ marginBottom: 18 }} wrap gap={12}>
        <div>
          <Title level={3} style={{ margin: 0, color: "#0f172a" }}>Imports</Title>
          <Text type="secondary">History of invoice and payment files imported to the system.</Text>
        </div>
        <Button type="primary" icon={I("InboxOutlined")} onClick={onImport}>Import file</Button>
      </Flex>
      <Table
        rowKey={(r, i) => i} pagination={false} dataSource={IMPORT_HISTORY} scroll={{ x: "max-content" }}
        columns={[
          { title: "Date", dataIndex: "fecha", width: 100, render: (v) => <Text style={{ fontSize: 13 }}>{v}</Text> },
          { title: "Type", dataIndex: "tipo", width: 90, render: (v) => <Text style={{ fontSize: 13 }}>{v}</Text> },
          { title: "File", dataIndex: "archivo", render: (v) => <Text style={{ fontSize: 13, fontFamily: mono }}>{v}</Text> },
          { title: "Records", dataIndex: "registros", align: "center", width: 96, render: (v) => <Text style={{ fontSize: 13 }}>{v}</Text> },
          { title: "Errors", dataIndex: "errores", align: "center", width: 84, render: (v) => v > 0 ? <Text style={{ fontSize: 13, color: "#d97706", fontWeight: 600 }}>{v}</Text> : <Text type="secondary" style={{ fontSize: 13 }}>—</Text> },
          { title: "User", dataIndex: "usuario", width: 120, render: (v) => <Text type="secondary" style={{ fontSize: 13 }}>{v}</Text> },
          { title: "Status", dataIndex: "estado", width: 130, render: (v) => v === "ok" ? <Tag color="green" style={{ marginInlineEnd: 0 }}>Completada</Tag> : <Tag color="gold" style={{ marginInlineEnd: 0 }}>Con errores</Tag> },
        ]}
        style={{ background: "#fff", borderRadius: 12, border: "1px solid #eef1f4" }}
      />
    </div>
  );
}

/* ============================================================= *
 *  IMPORT FLOW  — un solo archivo, el sistema hace el resto
 * ============================================================= */
const IMPORT_VALIDATIONS = [
  "Identificando tipo de archivo",
  "Validando estructura del archivo",
  "Verificando columnas requeridas",
  "Buscando registros duplicados",
  "Revisando errores de formato",
];
function ImportFlow({ open, onClose, onCreateInvoice, onOpenInvoice, onGoToPagos }) {
  const [step, setStep] = useState(1);
  const [uploadType, setUploadType] = useState(null);
  const [fileName, setFileName] = useState("");
  const [checks, setChecks] = useState([]);
  const [detected, setDetected] = useState(null);
  const [importPct, setImportPct] = useState(0);
  const [createdInv, setCreatedInv] = useState(null);

  const reset = () => { setStep(1); setUploadType(null); setFileName(""); setChecks([]); setDetected(null); setImportPct(0); setCreatedInv(null); };

  const handleFile = (file) => {
    const name = file.name || "archivo.xlsx";
    setFileName(name);
    setDetected(uploadType);
    setChecks(IMPORT_VALIDATIONS.map((label) => ({ label, done: false })));
    setStep(2);
    IMPORT_VALIDATIONS.forEach((_, i) => {
      setTimeout(() => {
        setChecks((prev) => prev.map((c, ci) => (ci === i ? { ...c, done: true } : c)));
        if (i === IMPORT_VALIDATIONS.length - 1) setTimeout(() => setStep(3), 400);
      }, (i + 1) * 420);
    });
  };

  const startImport = () => {
    setStep(4);
    setImportPct(0);
    const total = 24;
    let n = 0;
    const iv = setInterval(() => {
      n += Math.ceil(total / 12);
      const pct = Math.min(100, Math.round((n / total) * 100));
      setImportPct(pct);
      if (pct >= 100) {
        clearInterval(iv);
        setTimeout(() => {
          if (detected === "facturas") setCreatedInv(onCreateInvoice(24));
          setStep(5);
        }, 300);
      }
    }, 140);
  };

  const PREVIEW_FACTURAS = NAMES.slice(0, 5).map((n, i) => ({ key: i, name: n[0] + ", " + n[1], sdp: n[2], billed: BILLED_CYCLE[i % BILLED_CYCLE.length] }));
  const PREVIEW_PAGOS = CHECKS.slice(0, 5).map((c, i) => ({ key: i, check: c, insurer: INSURERS[i % INSURERS.length], amount: r2(BILLED_CYCLE[(i + 3) % BILLED_CYCLE.length] * 1.3), date: PAY_DATES[i % PAY_DATES.length] }));
  const pagosTotal = PREVIEW_PAGOS.reduce((s, r) => s + r.amount, 0) * 3.6; // rough scale to a plausible batch total

  return (
    <Modal open={open} onCancel={step === 4 ? undefined : onClose} closable={step !== 4} maskClosable={false} destroyOnClose footer={null} width={640} title="Import file">
      <Steps current={step - 1} size="small" items={[{ title: "File" }, { title: "Validation" }, { title: "Preview" }, { title: "Import" }, { title: "Done" }]} style={{ margin: "4px 0 28px" }} />

      {step === 1 ? (
        <div>
          {!uploadType ? (
            <div>
              <Text type="secondary" style={{ fontSize: 13 }}>¿Qué deseas importar?</Text>
              <Flex gap={12} style={{ marginTop: 16 }}>
                <div onClick={() => setUploadType("facturas")}
                  style={{ flex: 1, cursor: "pointer", padding: "22px 18px", borderRadius: 12, border: "1px solid #eef1f4", background: "#fafbfc" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "#eff4ff", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                    {I("ProfileOutlined", { style: { fontSize: 18 } })}
                  </div>
                  <div style={{ fontSize: 14.5, fontWeight: 650, color: "#0f172a" }}>Subir facturas</div>
                  <div style={{ fontSize: 12.5, color: "#94a3b8", marginTop: 4 }}>Archivo de facturas pendientes de pago</div>
                </div>
                <div onClick={() => setUploadType("pagos")}
                  style={{ flex: 1, cursor: "pointer", padding: "22px 18px", borderRadius: 12, border: "1px solid #eef1f4", background: "#fafbfc" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "#eff4ff", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                    {I("DollarOutlined", { style: { fontSize: 18 } })}
                  </div>
                  <div style={{ fontSize: 14.5, fontWeight: 650, color: "#0f172a" }}>Subir pagos</div>
                  <div style={{ fontSize: 12.5, color: "#94a3b8", marginTop: 4 }}>Archivos de pagos pendientes de aplicar.</div>
                </div>
              </Flex>
            </div>
          ) : (
            <div>
              <Flex justify="space-between" align="center">
                <Text type="secondary" style={{ fontSize: 13 }}>{uploadType === "pagos" ? "Sube tu archivo de pagos o remesas." : "Sube tu archivo de facturas."}</Text>
                <Button type="link" size="small" style={{ paddingInline: 0 }} onClick={() => setUploadType(null)}>Cambiar tipo</Button>
              </Flex>
              <Upload.Dragger accept=".xlsx,.xls,.csv" showUploadList={false} multiple={false}
                beforeUpload={(file) => { handleFile(file); return false; }}
                style={{ marginTop: 16, background: "#fafbfc" }}>
                <div style={{ padding: "24px 0" }}>
                  <div style={{ width: 46, height: 46, borderRadius: 12, background: "#eff4ff", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                    {I("InboxOutlined", { style: { fontSize: 22 } })}
                  </div>
                  <div style={{ fontSize: 14, color: "#0f172a", fontWeight: 600 }}>Arrastra tu archivo aquí</div>
                  <div style={{ fontSize: 12.5, color: "#94a3b8", marginTop: 2 }}>o haz clic para seleccionarlo desde tu computadora · .xlsx, .xls, .csv</div>
                </div>
              </Upload.Dragger>
            </div>
          )}
        </div>
      ) : null}

      {step === 2 ? (
        <div>
          <Flex align="center" gap={10} style={{ marginBottom: 18 }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: "#f1f5f9", color: "#475569", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
              {I("FileExcelOutlined")}
            </div>
            <div>
              <Text strong style={{ fontSize: 13.5 }}>{fileName}</Text>
              <div><Text type="secondary" style={{ fontSize: 11.5 }}>Validando archivo…</Text></div>
            </div>
          </Flex>
          <Progress percent={Math.round((checks.filter((c) => c.done).length / Math.max(1, checks.length)) * 100)} strokeColor="#2563eb" showInfo={false} style={{ marginBottom: 18 }} />
          <Flex vertical gap={10}>
            {checks.map((c, i) => (
              <Flex key={i} align="center" gap={10}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: c.done ? "#dcfce7" : "#f1f5f9", color: c.done ? "#16a34a" : "#cbd5e1", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                  {c.done ? I("CheckOutlined", { style: { fontSize: 11 } }) : null}
                </div>
                <Text style={{ fontSize: 13, color: c.done ? "#0f172a" : "#94a3b8" }}>{c.label}</Text>
              </Flex>
            ))}
          </Flex>
        </div>
      ) : null}

      {step === 3 ? (
        <div>
          <Alert type="success" showIcon message="Archivo válido" style={{ marginBottom: 16, borderRadius: 8 }} />
          <Flex gap={10} wrap style={{ marginBottom: 18 }}>
            {detected === "pagos" ? (
              <React.Fragment>
                <KpiCard icon="DollarOutlined" label="Claims nuevos" value={18} />
                <KpiCard icon="ProfileOutlined" label="Total amount" value={usd0(pagosTotal)} />
                <KpiCard icon="ExclamationCircleOutlined" label="Duplicados" value={1} tone="#d97706" />
                <KpiCard icon="CheckCircleOutlined" label="Errores" value={0} />
              </React.Fragment>
            ) : (
              <React.Fragment>
                <KpiCard icon="ProfileOutlined" label="Facturas nuevas" value={1} />
                <KpiCard icon="TeamOutlined" label="Líneas encontradas" value={24} />
                <KpiCard icon="ExclamationCircleOutlined" label="Duplicados" value={0} />
                <KpiCard icon="CheckCircleOutlined" label="Errores" value={0} />
              </React.Fragment>
            )}
          </Flex>
          <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 8 }}>Muestra de registros</Text>
          <Table
            size="small" pagination={false}
            dataSource={detected === "pagos" ? PREVIEW_PAGOS : PREVIEW_FACTURAS}
            columns={detected === "pagos" ? [
              { title: "Check #", dataIndex: "check", render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
              { title: "Insurer", dataIndex: "insurer", render: (v) => <Text style={{ fontSize: 12.5 }}>{v}</Text> },
              { title: "Date", dataIndex: "date", render: (v) => <Text type="secondary" style={{ fontSize: 12.5 }}>{v}</Text> },
              { title: "Amount", dataIndex: "amount", align: "right", render: (v) => <Text strong style={{ fontSize: 12.5 }}>{usd(v)}</Text> },
            ] : [
              { title: "Patient", dataIndex: "name", render: (v) => <Text style={{ fontSize: 12.5 }}>{v}</Text> },
              { title: "SDP / Insured ID", dataIndex: "sdp", render: (v) => <Text style={{ fontFamily: mono, fontSize: 12.5 }}>{v}</Text> },
              { title: "Billed", dataIndex: "billed", align: "right", render: (v) => <Text strong style={{ fontSize: 12.5 }}>{usd(v)}</Text> },
            ]}
            style={{ border: "1px solid #eef1f4", borderRadius: 8 }}
          />
          <Flex justify="flex-end" gap={8} style={{ marginTop: 20 }}>
            <Button onClick={reset}>Elegir otro archivo</Button>
            <Button type="primary" icon={I("ArrowRightOutlined")} onClick={startImport}>Importar</Button>
          </Flex>
        </div>
      ) : null}

      {step === 4 ? (
        <div style={{ padding: "28px 12px 8px", textAlign: "center" }}>
          <Spin size="large" />
          <div style={{ marginTop: 18 }}>
            <Text strong style={{ fontSize: 14, color: "#0f172a" }}>Importando {detected === "pagos" ? "pagos" : "factura"}…</Text>
          </div>
          <div style={{ maxWidth: 320, margin: "16px auto 6px" }}>
            <Progress percent={importPct} strokeColor="#2563eb" />
          </div>
          <Text type="secondary" style={{ fontSize: 12 }}>No cierres esta ventana.</Text>
        </div>
      ) : null}

      {step === 5 ? (
        <Result
          status="success"
          title={detected === "pagos" ? "Pagos importados" : "Factura importada"}
          subTitle={detected === "pagos"
            ? "Se importaron 18 claims por " + usd0(pagosTotal) + ". Ya están disponibles para conciliar."
            : "Se creó " + (createdInv ? createdInv.qb : "la factura") + " con 24 líneas nuevas, lista para conciliar."}
          extra={[
            detected === "pagos" ? (
              <Button key="go" type="primary" onClick={() => { onGoToPagos(); onClose(); }}>Ir a pagos sin aplicar</Button>
            ) : (
              <Button key="go" type="primary" onClick={() => { if (createdInv) onOpenInvoice(createdInv.id); onClose(); }}>Ir a la factura creada</Button>
            ),
            <Button key="again" onClick={reset}>Importar otro archivo</Button>,
          ]}
        />
      ) : null}
    </Modal>
  );
}

/* ============================================================= *
 *  ROOT
 * ============================================================= */
function Workspace({ onLogout }) {
  const [nav, setNav] = useState("dashboard");
  const [route, setRoute] = useState({ name: "list" });
  const [db, setDb] = useState(seedDb);
  const [q, setQ] = useState("");

  const actions = useMemo(() => ({
    apply: (invId, key, claimIds) => setDb((prev) => {
      const inv = INV_BY_ID[invId];
      const line = inv.lines.find((l) => l.key === key);
      const next = { ...prev, [invId]: { ...prev[invId], applied: { ...prev[invId].applied } } };
      const cur = (next[invId].applied[key] || []).slice();
      const adj = next[invId].adj[key] || 0;
      let total = cur.reduce((s, a) => s + a.amount, 0);
      claimIds.forEach((id) => {
        if (!cur.some((a) => a.claimId === id)) {
          const c = line.pool.find((x) => x.id === id);
          if (c) {
            const remaining = r2(line.billed - total - adj);
            const amt = r2(Math.min(c.amount, Math.max(0, remaining)));
            cur.push({ claimId: id, amount: amt });
            total = r2(total + amt);
          }
        }
      });
      next[invId].applied[key] = cur;
      return next;
    }),
    remove: (invId, key, claimId) => setDb((prev) => {
      const next = { ...prev, [invId]: { ...prev[invId], applied: { ...prev[invId].applied } } };
      next[invId].applied[key] = (next[invId].applied[key] || []).filter((a) => a.claimId !== claimId);
      return next;
    }),
    setAmount: (invId, key, claimId, amount) => setDb((prev) => {
      const next = { ...prev, [invId]: { ...prev[invId], applied: { ...prev[invId].applied } } };
      next[invId].applied[key] = (next[invId].applied[key] || []).map((a) => a.claimId === claimId ? { ...a, amount: r2(amount) } : a);
      return next;
    }),
    adjust: (invId, key, amount) => setDb((prev) => {
      const next = { ...prev, [invId]: { ...prev[invId], adj: { ...prev[invId].adj } } };
      next[invId].adj[key] = r2(amount);
      return next;
    }),
    finalize: (invId) => setDb((prev) => ({ ...prev, [invId]: { ...prev[invId], finalized: true } })),
    importInvoice: (lineCount) => {
      const inv = createImportedInvoice(lineCount);
      setDb((prev) => {
        const applied = {}, adj = {};
        inv.lines.forEach((l) => { applied[l.key] = []; adj[l.key] = 0; });
        return { ...prev, [inv.id]: { applied, adj, finalized: false } };
      });
      return inv;
    },
  }), []);

  const [importOpen, setImportOpen] = useState(false);

  const openInvoice = (id, navKey, lineKey) => { setNav(navKey || "facturas"); setRoute({ name: "invoice", id, lineKey: lineKey || null }); };
  const backToList = () => setRoute({ name: "list" });

  const inInvoice = route.name === "invoice" && (nav === "facturas" || nav === "facturas-pagadas" || nav === "facturas-todas" || nav === "facturas-cliente");
  const inv = inInvoice ? INV_BY_ID[route.id] : null;

  return (
    <Layout style={{ height: "100vh" }}>
      <Sider width={236} theme="light" style={{ borderRight: "1px solid #eef1f4" }}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
          <div style={{ padding: "20px 16px 16px" }}>
            <img src={LOGO_SRC} alt="A Caring Touch Home Care" style={{ width: 140, height: "auto", display: "block" }} />
          </div>
          <div style={{ flex: 1, overflow: "auto" }}>
            <Menu mode="inline" selectedKeys={[nav]} onClick={(e) => { setNav(e.key); if (e.key === "facturas" || e.key === "facturas-pagadas" || e.key === "facturas-todas" || e.key === "facturas-cliente") setRoute({ name: "list" }); }}
              items={navItems()} style={{ borderInlineEnd: "none", padding: "0 8px" }} />
          </div>
          <div style={{ padding: "8px 8px 16px", borderTop: "1px solid #eef1f4" }}>
            <div onClick={onLogout}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, cursor: "pointer", color: "#dc2626", fontSize: 14 }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#fef2f2"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}>
              {I("LogoutOutlined")}
              <span>Log out</span>
            </div>
          </div>
        </div>
      </Sider>

      <Layout>
        <Header style={{ padding: "0 24px", borderBottom: "1px solid #eef1f4", display: "flex", alignItems: "center", gap: 16, height: 60 }}>
          <Breadcrumb style={{ fontSize: 13.5 }}
            items={inInvoice
              ? [{ title: <a onClick={backToList} style={{ cursor: "pointer" }}>{navItems().find((i) => i.key === nav)?.label || "Facturas"}</a> }, { title: inv.qb }]
              : [{ title: navItems().find((i) => i.key === nav)?.label || "Facturas" }]} />
          <div style={{ flex: 1 }} />
          {inInvoice ? (
            <Input allowClear value={q} onChange={(e) => setQ(e.target.value)} prefix={I("SearchOutlined", { style: { color: "#94a3b8" } })}
              placeholder="Search patient or SDP…" variant="filled" style={{ maxWidth: 320 }} />
          ) : null}
          <Flex align="center" gap={10}>
            <Avatar style={{ background: "#e0e7ff", color: "#2563eb", fontWeight: 600 }} size={32}>AM</Avatar>
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>Ana Martinez</div>
              <div style={{ fontSize: 11.5, color: "#94a3b8" }}>Administrador</div>
            </div>
          </Flex>
        </Header>

        <Content style={{ padding: 24, overflow: "auto", height: "calc(100vh - 60px)" }}>
          {nav === "dashboard" ? (
            <Dashboard db={db} onOpenInvoice={openInvoice} onNav={setNav} onImport={() => setImportOpen(true)} />
          ) : nav === "importaciones" ? (
            <ImportacionesModule onImport={() => setImportOpen(true)} />
          ) : nav === "activity" ? (
            <ActivityLogView />
          ) : nav === "usuarios" ? (
            <UsersView />
          ) : nav === "pagos-todos" ? (
            <PagosTodosList db={db} onOpenInvoice={(id) => openInvoice(id, "facturas-todas")} />
          ) : inInvoice ? (
            <InvoiceWorkspace key={inv.id + ":" + (route.lineKey || "")} inv={inv} db={db} actions={actions} onBack={backToList} q={q} initialLineKey={route.lineKey} />
          ) : nav === "facturas-cliente" ? (
            <FacturasClienteList db={db} actions={actions} />
          ) : nav === "facturas" || nav === "facturas-pagadas" || nav === "facturas-todas" ? (
            <FacturasList db={db} onOpen={(id) => openInvoice(id, nav)} only={nav === "facturas-pagadas" ? "pagada" : nav === "facturas-todas" ? "todas" : "pendiente"} />
          ) : null}
        </Content>
      </Layout>

      <ImportFlow
        open={importOpen}
        onClose={() => setImportOpen(false)}
        onCreateInvoice={actions.importInvoice}
        onOpenInvoice={openInvoice}
        onGoToPagos={() => setNav("pagos-todos")}
      />
    </Layout>
  );
}

/* ============================================================= *
 *  USERS  — system access management
 * ============================================================= */
function UsersView() {
  const { message, modal } = AntApp.useApp();
  const [users, setUsers] = useState([
    { id: 1, name: "John", lastName: "Smith", email: "john.smith@octanesystems.mx", role: "Admin", status: "active", lastLogin: "2026-07-02 14:32" },
    { id: 2, name: "Maria", lastName: "Garcia", email: "maria.garcia@octanesystems.mx", role: "Editor", status: "active", lastLogin: "2026-07-02 10:15" },
    { id: 3, name: "Carlos", lastName: "Rodriguez", email: "carlos.rodriguez@octanesystems.mx", role: "Editor", status: "active", lastLogin: "2026-07-01 16:45" },
    { id: 4, name: "Ana", lastName: "Martinez", email: "ana.martinez@octanesystems.mx", role: "Editor", status: "inactive", lastLogin: "2026-06-28 09:20" },
    { id: 5, name: "Luis", lastName: "Hernandez", email: "luis.hernandez@octanesystems.mx", role: "Admin", status: "active", lastLogin: "2026-07-02 11:50" },
  ]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(null);

  const roles = [
    { value: "Admin", label: "Admin" },
    { value: "Editor", label: "Editor" },
  ];

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.lastName.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    setFormData({ id: null, name: "", lastName: "", email: "", role: "Editor", status: "active", password: "" });
    setEditingId("new");
  };
  const handleEdit = (user) => { setFormData({ ...user, password: "" }); setEditingId(user.id); };
  const handleSave = () => {
    if (!formData.name || !formData.lastName || !formData.email) {
      message.error("Please fill in all required fields");
      return;
    }
    if (formData.id === null) {
      const newUser = { ...formData, id: Math.max(...users.map((u) => u.id), 0) + 1, lastLogin: "Never" };
      setUsers([...users, newUser]);
      message.success("User created successfully");
    } else {
      setUsers(users.map((u) => (u.id === editingId ? formData : u)));
      message.success("User updated successfully");
    }
    setEditingId(null); setFormData(null);
  };
  const handleDelete = (id) => modal.confirm({
    title: "Delete user", icon: I("ExclamationCircleFilled"),
    content: "This action cannot be undone.",
    okText: "Delete", okButtonProps: { danger: true }, cancelText: "Cancel",
    onOk: () => { setUsers(users.filter((u) => u.id !== id)); message.success("User deleted"); },
  });
  const handleResetPassword = () => modal.confirm({
    title: "Reset password", icon: I("LockOutlined"),
    content: "A password reset link will be sent to the user's email.",
    okText: "Send reset link", cancelText: "Cancel",
    onOk: () => message.success("Password reset link sent"),
  });

  const columns = [
    { title: "Name", dataIndex: "name", width: 150, render: (v, r) => <Text strong>{v} {r.lastName}</Text> },
    { title: "Email", dataIndex: "email", width: 240, render: (v) => <Text style={{ fontFamily: "ui-monospace, monospace", fontSize: 12.5 }}>{v}</Text> },
    { title: "Role", dataIndex: "role", width: 110, render: (v) => <Tag color={v === "Admin" ? "blue" : "default"}>{v}</Tag> },
    { title: "Status", dataIndex: "status", width: 100, render: (v) => <Tag color={v === "active" ? "green" : "default"}>{v === "active" ? "Active" : "Inactive"}</Tag> },
    { title: "Last login", dataIndex: "lastLogin", width: 160, render: (v) => <Text type="secondary" style={{ fontSize: 12.5 }}>{v}</Text> },
    {
      title: "Actions", width: 180, align: "right",
      render: (_, r) => (
        <Space size="small">
          <Button size="middle" icon={I("EditOutlined")} onClick={() => handleEdit(r)}>Edit</Button>
          <Dropdown menu={{ items: [
            { key: "reset", label: "Reset password", icon: I("LockOutlined"), onClick: () => handleResetPassword(r.id) },
            { key: "delete", label: "Delete", icon: I("DeleteOutlined"), danger: true, onClick: () => handleDelete(r.id) },
          ] }}>
            <Button size="middle" icon={I("MoreOutlined")} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Flex justify="space-between" align="center" style={{ marginBottom: 20 }} wrap gap={12}>
        <div>
          <Title level={3} style={{ margin: 0, color: "#0f172a" }}>Users</Title>
          <Text type="secondary">Manage who can access the system and their permissions.</Text>
        </div>
        <Button type="primary" icon={I("UserAddOutlined")} onClick={handleAdd}>Add user</Button>
      </Flex>

      {editingId !== null && formData ? (
        <Modal
          open
          title={editingId === "new" ? "New user" : "Edit user"}
          onCancel={() => { setEditingId(null); setFormData(null); }}
          onOk={handleSave}
          okText="Save"
          cancelText="Cancel"
          width={560}
          okButtonProps={{ icon: I("SaveOutlined") }}
        >
          <Flex gap={16} wrap style={{ marginTop: 12 }}>
            <div style={{ flex: "1 1 200px", minWidth: 180 }}>
              <Text style={{ display: "block", marginBottom: 6, fontSize: 12.5, fontWeight: 600 }}>First name *</Text>
              <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="First name" />
            </div>
            <div style={{ flex: "1 1 200px", minWidth: 180 }}>
              <Text style={{ display: "block", marginBottom: 6, fontSize: 12.5, fontWeight: 600 }}>Last name *</Text>
              <Input value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} placeholder="Last name" />
            </div>
            <div style={{ flex: "1 1 100%", minWidth: 200 }}>
              <Text style={{ display: "block", marginBottom: 6, fontSize: 12.5, fontWeight: 600 }}>Email *</Text>
              <Input value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="user@octanesystems.mx" type="email" />
            </div>
            <div style={{ flex: "1 1 160px", minWidth: 150 }}>
              <Text style={{ display: "block", marginBottom: 6, fontSize: 12.5, fontWeight: 600 }}>Role</Text>
              <Select value={formData.role} onChange={(v) => setFormData({ ...formData, role: v })} options={roles} style={{ width: "100%" }} />
            </div>
            <div style={{ flex: "1 1 200px", minWidth: 180 }}>
              <Text style={{ display: "block", marginBottom: 6, fontSize: 12.5, fontWeight: 600 }}>{editingId === "new" ? "Password" : "New password"}</Text>
              <Input.Password value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} placeholder={editingId === "new" ? "Auto-generated if left blank" : "Leave blank to keep current"} />
            </div>
          </Flex>
        </Modal>
      ) : null}

      <Flex style={{ marginBottom: 12 }}>
        <Input allowClear value={search} onChange={(e) => setSearch(e.target.value)}
          prefix={I("SearchOutlined", { style: { color: "#94a3b8" } })}
          placeholder="Search by name or email…" variant="filled" style={{ maxWidth: 340 }} />
      </Flex>

      <Table rowKey="id" size="small" columns={columns} dataSource={filtered}
        pagination={{ pageSize: 10, showSizeChanger: false }}
        style={{ background: "#fff", borderRadius: 12, border: "1px solid #eef1f4", overflow: "hidden" }} />
    </div>
  );
}

/* ============================================================= *
 *  LOGIN SCREEN
 * ============================================================= */
function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const submit = () => onLogin();

  return (
    <div style={{ minHeight: "100vh", background: "#eaf0ff", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 1040, background: "#fff", borderRadius: 18, boxShadow: "0 24px 60px rgba(37,99,235,.10)", overflow: "hidden", display: "flex", minHeight: 560 }}>
        {/* left — form */}
        <div style={{ flex: "1 1 50%", padding: "56px 56px 48px", display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 520 }}>
          <div style={{ marginBottom: 40 }}>
            <img src={LOGO_SRC} alt="A Caring Touch Home Care" style={{ height: 58, width: "auto", display: "block" }} />
          </div>

          <Title level={3} style={{ margin: "0 0 28px", color: "#0f172a" }}>Login to your account</Title>

          <Flex vertical gap={14}>
            <Input
              size="large"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onPressEnter={submit}
              prefix={I("UserOutlined", { style: { color: "#94a3b8" } })}
              placeholder="Username"
            />
            <Input.Password
              size="large"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onPressEnter={submit}
              prefix={I("LockOutlined", { style: { color: "#94a3b8" } })}
              placeholder="Password"
            />
          </Flex>

          <Flex justify="space-between" align="center" style={{ margin: "18px 0 24px" }}>
            <Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)}>Remember me</Checkbox>
            <a style={{ color: "#2563eb", fontWeight: 600 }}>Forgot password?</a>
          </Flex>

          <Button type="primary" size="large" block onClick={submit} style={{ height: 46, fontWeight: 600, fontSize: 15 }}>Login</Button>
        </div>

        {/* right — brand panel */}
        <div style={{ flex: "1 1 50%", borderLeft: "1px solid #eef1f4", background: "linear-gradient(160deg,#f5f7ff 0%,#eef2ff 100%)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <div style={{ position: "absolute", width: 340, height: 340, borderRadius: "50%", background: "#e0e7ff", opacity: 0.6, filter: "blur(2px)" }} />
          <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            {/* document being reconciled */}
            <div style={{ position: "relative", width: 168, height: 210 }}>
              <div style={{ position: "absolute", inset: 0, background: "#fff", borderRadius: 14, boxShadow: "0 16px 40px rgba(37,99,235,.16)", border: "1px solid #e5eaff", padding: "22px 18px" }}>
                <div style={{ width: 46, height: 46, borderRadius: 10, background: "#eff4ff", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  {I("FileTextOutlined", { style: { fontSize: 22 } })}
                </div>
                {[76, 100, 62].map((w, i) => (
                  <div key={i} style={{ height: 8, width: w + "%", borderRadius: 6, background: "#eef1f6", marginBottom: 10 }} />
                ))}
                <div style={{ height: 8, width: "40%", borderRadius: 6, background: "#dcfce7", marginTop: 18 }} />
              </div>
              <div style={{ position: "absolute", right: -22, bottom: -18, width: 60, height: 60, borderRadius: "50%", background: "#2563eb", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 28px rgba(37,99,235,.35)", fontSize: 26, fontWeight: 700 }}>
                $
              </div>
              <div style={{ position: "absolute", left: -18, top: 10, width: 40, height: 40, borderRadius: "50%", background: "#dcfce7", color: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px rgba(22,163,74,.2)" }}>
                {I("CheckOutlined", { style: { fontSize: 18 } })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const THEME = {
  token: {
    colorPrimary: "#2563eb", borderRadius: 8, fontSize: 14,
    colorTextHeading: "#0f172a", colorBgLayout: "#f6f7f9",
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif",
  },
  components: {
    Layout: { siderBg: "#ffffff", headerBg: "#ffffff", bodyBg: "#f6f7f9" },
    Menu: { itemSelectedBg: "#eff4ff", itemSelectedColor: "#2563eb", itemBorderRadius: 8, itemHeight: 40, itemMarginInline: 0 },
    Table: { headerBg: "#fafbfc", headerColor: "#64748b", borderColor: "#eef1f4", cellPaddingBlockSM: 8, rowHoverBg: "#f7f9fc" },
    Card: { boxShadow: "0 1px 2px rgba(15,23,42,.04)" },
  },
};

function Root() {
  const [authed, setAuthed] = useState(() => {
    try { return localStorage.getItem("recon_authed") !== "0"; } catch (e) { return true; }
  });
  const login = () => { try { localStorage.setItem("recon_authed", "1"); } catch (e) {} setAuthed(true); };
  const logout = () => { try { localStorage.setItem("recon_authed", "0"); } catch (e) {} setAuthed(false); };

  return (
    <ConfigProvider theme={THEME}>
      <AntApp>
        <style>{`.row-active > td { background: #f2f6ff !important; }`}</style>
        {authed ? <Workspace onLogout={logout} /> : <LoginScreen onLogin={login} />}
      </AntApp>
    </ConfigProvider>
  );
}
window.WorkspaceApp = Root;
