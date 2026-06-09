# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 工作空间概述

这是一个 **ROS Noetic (Ubuntu 20.04) catkin 工作空间**，用于[六部工坊](http://www.6-robot.com)的 WPR 系列机器人。包含仿真环境、实体机器人驱动、行为逻辑、地图航点工具和教程代码，支持启智ROS、启智AI、启智MANI、启程3(WPV3)、启明1(WPR1) 等型号。当前主要面向**真机开发**。

## 构建命令

```bash
# 构建整个工作空间
cd ~/demo
catkin_make

# 构建后加载环境变量
source devel/setup.bash
```

## 真机常用启动命令

```bash
# 启智ROS基础驱动（电机+IMU+激光雷达+Kinect）
roslaunch wpb_home_bringup normal.launch

# 仅启动里程计和IMU
roslaunch wpb_home_bringup odom.launch

# SLAM建图（Hector或GMapping）
roslaunch wpb_home_tutorials hector_mapping.launch
roslaunch wpb_home_tutorials gmapping.launch

# 导航
roslaunch wpb_home_tutorials nav.launch

# 物体检测与抓取
roslaunch wpb_home_behaviors all_servers.launch
rosrun wpb_home_tutorials wpb_home_grab_client

# 人脸检测
roslaunch wpb_home_tutorials face_detect.launch

# 语音识别
roslaunch wpb_home_tutorials speech_recognition.launch

# 航点管理
roslaunch waterplus_map_tools add_waypoint.launch
rosrun waterplus_map_tools wp_saver         # 保存航点
rosrun waterplus_map_tools wp_nav_test      # 航点遍历

# 巡线导航
roslaunch wpb_home_tutorials nav_cruise.launch

# 目标跟随
roslaunch wpb_home_tutorials follow.launch
```

## 安装依赖与设备权限

```bash
# 安装 Noetic 依赖项
src/wpb_home/wpb_home_bringup/scripts/install_for_noetic.sh
src/waterplus_map_tools/scripts/install_for_noetic.sh

# 设置设备权限（Kinect、激光雷达、电机等USB设备）
roscd wpb_home_bringup && cd scripts
chmod +x create_udev_rules.sh && ./create_udev_rules.sh
```

## 架构

### src/ 下的三个主要包

**wpb_home** — 真机驱动和行为（分为子包）
- `wpb_home_bringup` — 硬件驱动节点（电机编码器、IMU、激光雷达滤波、手柄控制），URDF模型，控制器配置
- `wpb_home_behaviors` — Action Server：抓取(`wpb_home_grab_action`)、放置(`wpb_home_place_action`)、三维物体检测(`wpb_home_objects_3d`)、人脸检测(`wpb_home_face_detect_3d`)、传递(`wpb_home_pass_server`)
- `wpb_home_tutorials` — C++教程/示例节点（导航、SLAM、抓取、语音、人脸、激光雷达、IMU、巡线、跟随等）
- `wpb_home_python` / `wpb_home_python3` — 上述教程的Python 2 / Python 3 版本
- `wpb_home_remote` — 远程/Web界面launch文件（导航、抓取、取物、监控）
- `wpbh_local_planner` — 自定义局部路径规划插件

**wpr_simulation** — Gazebo仿真环境（真机调试前的仿真验证）
- `launch/` — 各型号和场景的launch文件（wpb_*对应启智ROS，wpr1_*对应启明1）
- `worlds/` — Gazebo世界文件，`models/` — 机器人与家具模型
- `src/` — 仿真驱动节点和Gazebo插件，`scripts/` — Python demo脚本

**waterplus_map_tools** — 航点/充电桩管理的Rviz插件和独立工具
- Rviz插件：`add_waypoint_tool`、`add_charger_tool`（基于Qt）
- 自定义消息：`Waypoint.msg`（名称+位姿）
- 自定义服务：`SaveWaypoints`、`AddNewWaypoint`、`GetNumOfWaypoints`、`GetWaypointByIndex`、`GetWaypointByName`、`GetChargerByName`
- 独立节点：`wp_manager`、`wp_saver`、`wp_edit_node`、`wp_nav_test`、`wp_nav_remote`(UDP)、`wp_navi_server`、`pose_navi_server`

### 机器人命名约定

- `wpb_*` — 启智ROS (WPB Home) 机器人
- `wpr1_*` — 启明1 (WPR1) 服务机器人
- `wpv3_*` — 启程3 (WPV3) 机器人
- `wpb_home_mani` — 启智ROS带机械臂版本

### 编程语言分布

- C++节点在 `src/*.cpp` — 通过CMakeLists.txt编译，用 `rosrun` 运行
- Python脚本在 `scripts/*.py` — 直接用 `rosrun` 运行
- `wpb_home_python3` 是 `wpb_home_python` 的 Python 3 版本（后者为 Python 2）

### 真机开发要点

- 真机启动顺序：先 `roslaunch wpb_home_bringup normal.launch` 启动驱动，再根据功能需要启动对应的behaviors/tutorials节点
- 硬件依赖USB设备权限，首次使用需运行 `create_udev_rules.sh`
- URDF模型在 `wpb_home_bringup/urdf/` 下，普通版 `wpb_home.urdf`，机械臂版 `wpb_home_mani.urdf`
- 控制器参数配置在 `wpb_home_bringup/config/wpb_home.yaml`